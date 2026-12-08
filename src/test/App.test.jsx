import { beforeEach, afterEach, describe, expect, it } from '@jest/globals';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { limpiarCacheDestinos } from '../services/destinosService';
import App from '../App';

beforeEach(() => {
  localStorage.clear();
  window.history.replaceState({}, '', '/');
  limpiarCacheDestinos();
});
afterEach(() => limpiarCacheDestinos());

describe('Navegación y preferencias de MundoViajes', () => {
  it('permite explorar destinos desde el inicio y regresar', async () => {
    const usuario = userEvent.setup();
    render(<App />);
    expect(screen.getByRole('heading', { name: /Bienvenidos/ })).toBeInTheDocument();
    await usuario.click(screen.getByRole('link', { name: 'Explorar destinos' }));
    expect(await screen.findByRole('heading', { name: 'París' })).toBeInTheDocument();
    await usuario.click(screen.getByRole('link', { name: 'Inicio' }));
    expect(screen.getByRole('heading', { name: /Bienvenidos/ })).toBeInTheDocument();
  });
  it('cambia el tema y conserva la preferencia al montar nuevamente', async () => {
    const usuario = userEvent.setup();
    const vista = render(<App />);
    await usuario.click(screen.getByRole('button', { name: 'Activar modo oscuro' }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
    expect(localStorage.getItem('mundoviajes-tema')).toBe('oscuro');
    vista.unmount();
    render(<App />);
    await usuario.click(screen.getByRole('button', { name: 'Activar modo claro' }));
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });
  it('recupera una ruta inexistente mediante el enlace de inicio', async () => {
    window.history.replaceState({}, '', '/ruta-inexistente');
    const usuario = userEvent.setup();
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Error 404' })).toBeInTheDocument();
    await usuario.click(screen.getByRole('link', { name: 'Volver al inicio' }));
    expect(screen.getByRole('heading', { name: /Bienvenidos/ })).toBeInTheDocument();
  });
});
