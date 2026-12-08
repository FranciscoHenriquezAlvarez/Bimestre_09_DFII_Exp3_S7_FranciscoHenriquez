import {
  afterEach,
  describe,
  expect,
  it,
} from '@jest/globals';

import client from '../graphql/client';

import {
  OBTENER_VUELOS,
  OBTENER_HOTELES,
} from '../graphql/queries';

// Consultar mediante el cliente Apollo real de la aplicación.
// Las solicitudes son interceptadas por los manejadores
// originales de MSW configurados en setup.js.

async function consultarVuelos(destinoId) {
  const resultado = await client.query({
    query: OBTENER_VUELOS,
    variables: { destinoId },
    fetchPolicy: 'no-cache',
  });

  return resultado.data.vuelos;
}

async function consultarHoteles(destinoId) {
  const resultado = await client.query({
    query: OBTENER_HOTELES,
    variables: { destinoId },
    fetchPolicy: 'no-cache',
  });

  return resultado.data.hoteles;
}

describe('Integración de Apollo Client con MSW', () => {
  afterEach(async () => {
    await client.clearStore();
  });

  it('dispone del cliente Apollo configurado para MundoViajes', () => {
    expect(client).toBeDefined();
    expect(client.cache).toBeDefined();
    expect(typeof client.query).toBe('function');
  });

  it('obtiene los vuelos originales de París mediante GraphQL', async () => {
    const vuelos = await consultarVuelos('paris');

    expect(vuelos).toHaveLength(2);

    expect(vuelos).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          aerolinea: 'Air France',
          destino: 'París',
          asientosDisponibles: 12,
        }),
        expect.objectContaining({
          aerolinea: 'LATAM Airlines',
          destino: 'París',
          asientosDisponibles: 8,
        }),
      ]),
    );
  });

  it('obtiene los hoteles originales de París mediante GraphQL', async () => {
    const hoteles = await consultarHoteles('paris');

    expect(hoteles).toHaveLength(2);

    expect(hoteles).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          nombre: 'Hotel Eiffel Seine',
          ciudad: 'París',
          habitacionesDisponibles: 5,
        }),
        expect.objectContaining({
          nombre: 'Paris Marriott Champs Elysees',
          ciudad: 'París',
          habitacionesDisponibles: 3,
        }),
      ]),
    );
  });

  it('filtra correctamente los vuelos correspondientes a Roma', async () => {
    const vuelos = await consultarVuelos('roma');

    expect(vuelos).toHaveLength(2);

    expect(vuelos).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          aerolinea: 'Iberia',
          destino: 'Roma',
          asientosDisponibles: 15,
        }),
        expect.objectContaining({
          aerolinea: 'Air France',
          destino: 'Roma',
          asientosDisponibles: 6,
        }),
      ]),
    );

    expect(
      vuelos.every((vuelo) => vuelo.destino === 'Roma'),
    ).toBe(true);
  });

  it('filtra correctamente los hoteles correspondientes a Roma', async () => {
    const hoteles = await consultarHoteles('roma');

    expect(hoteles).toHaveLength(2);

    expect(hoteles).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          nombre: 'Hotel Artemide',
          ciudad: 'Roma',
          habitacionesDisponibles: 7,
        }),
        expect.objectContaining({
          nombre: 'Rome Cavalieri',
          ciudad: 'Roma',
          habitacionesDisponibles: 2,
        }),
      ]),
    );

    expect(
      hoteles.every((hotel) => hotel.ciudad === 'Roma'),
    ).toBe(true);
  });

  it('obtiene vuelos y hoteles de todos los destinos disponibles', async () => {
    const destinos = [
      { id: 'paris', nombre: 'París' },
      { id: 'roma', nombre: 'Roma' },
      { id: 'tokio', nombre: 'Tokio' },
      { id: 'cancun', nombre: 'Cancún' },
    ];

    for (const destino of destinos) {
      const vuelos = await consultarVuelos(destino.id);
      const hoteles = await consultarHoteles(destino.id);

      expect(vuelos).toHaveLength(2);
      expect(hoteles).toHaveLength(2);

      expect(
        vuelos.every((vuelo) => vuelo.destino === destino.nombre),
      ).toBe(true);

      expect(
        hoteles.every((hotel) => hotel.ciudad === destino.nombre),
      ).toBe(true);
    }
  });

  it('devuelve una lista vacía de vuelos para un destino inexistente', async () => {
    const vuelos = await consultarVuelos('no-existe');

    expect(vuelos).toEqual([]);
  });

  it('devuelve una lista vacía de hoteles para un destino inexistente', async () => {
    const hoteles = await consultarHoteles('no-existe');

    expect(hoteles).toEqual([]);
  });
});