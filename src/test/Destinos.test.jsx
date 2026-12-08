import { beforeEach, afterEach, describe, expect, it, jest } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { http, HttpResponse, delay } from 'msw';
import { server } from '../mocks/server';
import { limpiarCacheDestinos } from '../services/destinosService';
import Destinos from '../pages/Destinos';

const url = 'http://localhost/api/destinos';
function renderizarDestinos() {
  return render(<MemoryRouter><Destinos /></MemoryRouter>);
}
beforeEach(() => limpiarCacheDestinos());
afterEach(() => limpiarCacheDestinos());

describe('Página Destinos', () => {
  it('muestra un mensaje mientras se cargan los destinos', async () => {
    server.use(http.get(url, async () => {
      await delay(50);
      return HttpResponse.json([]);
    }));
    renderizarDestinos();
    expect(screen.getByRole('status')).toHaveTextContent('Cargando destinos turísticos...');
    await screen.findByText('No hay destinos disponibles actualmente.');
  });
  it('muestra los destinos obtenidos correctamente', async () => {
    renderizarDestinos();
    expect(await screen.findByRole('heading', { name: 'París' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Roma' })).toBeInTheDocument();
    expect(screen.getAllByRole('article')).toHaveLength(4);
    expect(screen.getByRole('region', { name: 'Destinos turísticos disponibles' })).toBeInTheDocument();
  });
  it('muestra un mensaje cuando falla la consulta REST', async () => {
    server.use(http.get(url, () => HttpResponse.error()));
    renderizarDestinos();
    const error = await screen.findByRole('alert');
    expect(error).toHaveTextContent('No pudimos cargar los destinos');
    expect(error).toHaveTextContent('No fue posible conectar con el servicio de destinos.');
    expect(screen.getByRole('button', { name: 'Reintentar consulta' })).toBeInTheDocument();
  });
  it('permite reintentar la consulta después de un error', async () => {
    const fallo = jest.fn(() => new HttpResponse(null, { status: 500 }));
    server.use(http.get(url, fallo, { once: true }));
    const usuario = userEvent.setup();
    renderizarDestinos();
    expect(await screen.findByRole('alert')).toHaveTextContent('Error HTTP: 500');
    await usuario.click(screen.getByRole('button', { name: 'Reintentar consulta' }));
    expect(await screen.findByRole('heading', { name: 'París' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Roma' })).toBeInTheDocument();
    expect(fallo).toHaveBeenCalledTimes(1);
  });
  it('informa cuando no existen destinos disponibles', async () => {
    server.use(http.get(url, () => HttpResponse.json([])));
    renderizarDestinos();
    expect(await screen.findByText('No hay destinos disponibles actualmente.')).toBeInTheDocument();
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
  });
});
