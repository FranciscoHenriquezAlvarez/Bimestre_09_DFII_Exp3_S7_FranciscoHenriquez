import { beforeEach, afterEach, describe, expect, it } from '@jest/globals';
import { graphql, http, HttpResponse } from 'msw';
import { server } from '../mocks/server';
import { limpiarCacheDestinos } from '../services/destinosService';

import {
  render,
  screen,
  waitFor,
} from '@testing-library/react';

import {
  MemoryRouter,
  Route,
  Routes,
} from 'react-router-dom';

import {
  ApolloClient,
  InMemoryCache,
  HttpLink,
} from '@apollo/client';

import {
  ApolloProvider,
} from '@apollo/client/react';

import userEvent from '@testing-library/user-event';

import DetalleDestino from '../pages/DetalleDestino';

const vuelosSimulados = [
  {
    __typename: 'Vuelo',
    id: 'vuelo-1',
    aerolinea: 'Aerolínea de Prueba',
    origen: 'Santiago',
    destino: 'París',
    precio: 850000,
    duracion: '14 horas',
    fechaSalida: '2027-01-15',
    fechaLlegada: '2027-01-16',
    asientosDisponibles: 12,
  },
];

const hotelesSimulados = [
  {
    __typename: 'Hotel',
    id: 'hotel-1',
    nombre: 'Hotel de Prueba',
    ciudad: 'París',
    estrellas: 4,
    precioNoche: 120000,
    fechaEntrada: '2027-01-16',
    fechaSalida: '2027-01-22',
    habitacionesDisponibles: 5,
  },
];

// Interceptar las operaciones HTTP de Apollo mediante MSW.
const clientes = [];
function crearClienteApollo({ vuelos = vuelosSimulados, hoteles = hotelesSimulados,
  errorVuelos = null, errorHoteles = null, operaciones = [] } = {}) {
  const api = graphql.link('http://localhost/graphql');
  server.use(
    api.query('ObtenerVuelos', ({ variables }) => {
      operaciones.push({ nombre: 'ObtenerVuelos', variables });
      return HttpResponse.json(errorVuelos ? { errors: [{ message: errorVuelos }] } : { data: { vuelos } });
    }),
    api.query('ObtenerHoteles', ({ variables }) => {
      operaciones.push({ nombre: 'ObtenerHoteles', variables });
      return HttpResponse.json(errorHoteles ? { errors: [{ message: errorHoteles }] } : { data: { hoteles } });
    }),
  );
  const cliente = new ApolloClient({
    link: new HttpLink({ uri: 'http://localhost/graphql' }),
    cache: new InMemoryCache(),
  });
  clientes.push(cliente);
  return cliente;
}

// Renderizar la página con React Router y Apollo Client.
function renderizarDetalle({
  id = 'paris',
  configuracionApollo = {},
} = {}) {
  const cliente = crearClienteApollo(configuracionApollo);

  return render(
    <ApolloProvider client={cliente}>
      <MemoryRouter initialEntries={[`/destinos/${id}`]}>
        <Routes>
          <Route
            path="/destinos/:id"
            element={<DetalleDestino />}
          />
        </Routes>
      </MemoryRouter>
    </ApolloProvider>,
  );
}

beforeEach(() => limpiarCacheDestinos());
afterEach(() => {
  clientes.splice(0).forEach((cliente) => cliente.stop());
  limpiarCacheDestinos();
});

describe('Página DetalleDestino con Apollo Client', () => {
  it('muestra correctamente los vuelos y hoteles del destino', async () => {
    renderizarDetalle();

    expect(
      await screen.findByText('Aerolínea de Prueba'),
    ).toBeInTheDocument();

    expect(
      await screen.findByText('Hotel de Prueba'),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: /Vuelos y hoteles en París/,
      }),
    ).toBeInTheDocument();

    expect(
      screen.getByText(/14 horas/),
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText('4 estrellas'),
    ).toBeInTheDocument();
  });

  it('envía el identificador correcto en las consultas GraphQL', async () => {
    const operaciones = [];

    renderizarDetalle({
      configuracionApollo: {
        operaciones,
      },
    });

    await waitFor(() => {
      expect(operaciones).toHaveLength(2);
    });

    await screen.findByText('Aerolínea de Prueba');
    await screen.findByText('Hotel de Prueba');
    expect(operaciones).toEqual(
      expect.arrayContaining([
        {
          nombre: 'ObtenerVuelos',
          variables: {
            destinoId: 'paris',
          },
        },
        {
          nombre: 'ObtenerHoteles',
          variables: {
            destinoId: 'paris',
          },
        },
      ]),
    );
  });

  it('informa cuando el destino solicitado no existe', async () => {
    const operaciones = [];

    renderizarDetalle({
      id: 'destino-inexistente',
      configuracionApollo: {
        operaciones,
      },
    });

    expect(
      await screen.findByRole('heading', {
        name: 'Destino no encontrado',
      }),
    ).toBeInTheDocument();

    expect(operaciones).toHaveLength(0);

    expect(
      screen.getByRole('link', {
        name: /Volver a destinos/,
      }),
    ).toHaveAttribute('href', '/destinos');
  });

  it('informa cuando no existen vuelos ni hoteles disponibles', async () => {
    renderizarDetalle({
      configuracionApollo: {
        vuelos: [],
        hoteles: [],
      },
    });

    expect(
      await screen.findByText(
        'No hay vuelos disponibles para este destino.',
      ),
    ).toBeInTheDocument();

    expect(
      await screen.findByText(
        'No hay hoteles disponibles para este destino.',
      ),
    ).toBeInTheDocument();
  });

  it('muestra un mensaje cuando falla una consulta GraphQL', async () => {
    renderizarDetalle({
      configuracionApollo: {
        errorVuelos: 'Error simulado del servicio de vuelos.',
      },
    });

    const mensajeError = await screen.findByRole('alert');

    expect(mensajeError).toHaveTextContent(
      'No fue posible cargar los vuelos',
    );

    expect(mensajeError).toHaveTextContent(
      'Error simulado del servicio de vuelos.',
    );

    expect(
      screen.getByRole('button', {
        name: 'Reintentar',
      }),
    ).toBeInTheDocument();

    // El error de vuelos no debe impedir mostrar hoteles.
    expect(
      await screen.findByText('Hotel de Prueba'),
    ).toBeInTheDocument();
  });

  it('muestra las fechas y disponibilidad de los vuelos', async () => {
    renderizarDetalle();

    expect(
      await screen.findByText('Aerolínea de Prueba'),
    ).toBeInTheDocument();

    const seccionVuelos = screen.getByRole('region', {
      name: /Vuelos disponibles/,
    });

    expect(seccionVuelos).toHaveTextContent(
      '15 de enero de 2027',
    );

    expect(seccionVuelos).toHaveTextContent(
      '16 de enero de 2027',
    );

    expect(seccionVuelos).toHaveTextContent(
      '12 asientos disponibles',
    );
  });

  it('muestra las fechas y disponibilidad de los hoteles', async () => {
    renderizarDetalle();

    expect(
      await screen.findByText('Hotel de Prueba'),
    ).toBeInTheDocument();

    const seccionHoteles = screen.getByRole('region', {
      name: /Hoteles disponibles/,
    });

    expect(seccionHoteles).toHaveTextContent(
      '16 de enero de 2027',
    );

    expect(seccionHoteles).toHaveTextContent(
      '22 de enero de 2027',
    );

    expect(seccionHoteles).toHaveTextContent(
      '5 habitaciones disponibles',
    );
  });
});
describe('Recuperación de errores del detalle', () => {
  it('reintenta la consulta REST y recupera el destino', async () => {
    server.use(http.get('http://localhost/api/destinos', () => new HttpResponse(null, { status: 500 }), { once: true }));
    const usuario = userEvent.setup();
    renderizarDetalle();
    expect(await screen.findByRole('alert')).toHaveTextContent('No fue posible cargar el destino');
    await usuario.click(screen.getByRole('button', { name: 'Reintentar consulta' }));
    expect(await screen.findByText('Hotel de Prueba')).toBeInTheDocument();
    expect(await screen.findByText('Aerolínea de Prueba')).toBeInTheDocument();
  });
  it('recupera vuelos y hoteles después de errores GraphQL', async () => {
    const usuario = userEvent.setup();
    renderizarDetalle({ configuracionApollo: { errorVuelos: 'Fallo vuelos', errorHoteles: 'Fallo hoteles' } });
    await screen.findByText('Fallo vuelos');
    await screen.findByText('Fallo hoteles');
    const api = graphql.link('http://localhost/graphql');
    server.use(
      api.query('ObtenerVuelos', () => HttpResponse.json({ data: { vuelos: vuelosSimulados } })),
      api.query('ObtenerHoteles', () => HttpResponse.json({ data: { hoteles: hotelesSimulados } })),
    );
    const botones = screen.getAllByRole('button', { name: 'Reintentar' });
    await usuario.click(botones[0]);
    await usuario.click(botones[1]);
    expect(await screen.findByText('Aerolínea de Prueba')).toBeInTheDocument();
    expect(await screen.findByText('Hotel de Prueba')).toBeInTheDocument();
  });
  it('informa fechas y disponibilidad no suministradas', async () => {
    renderizarDetalle({ configuracionApollo: {
      vuelos: [{ ...vuelosSimulados[0], fechaSalida: null, asientosDisponibles: null }],
      hoteles: [{ ...hotelesSimulados[0], fechaEntrada: null, habitacionesDisponibles: null }],
    } });
    await screen.findByText('Aerolínea de Prueba');
    await screen.findByText('Hotel de Prueba');
    expect(screen.getAllByText(/No informada/)).toHaveLength(2);
    expect(screen.getByRole('region', { name: /Vuelos disponibles/ })).toHaveTextContent('0 asientos disponibles');
    expect(screen.getByRole('region', { name: /Hoteles disponibles/ })).toHaveTextContent('0 habitaciones disponibles');
  });
});
