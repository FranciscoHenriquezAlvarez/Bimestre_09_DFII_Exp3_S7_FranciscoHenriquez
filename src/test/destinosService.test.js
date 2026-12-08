import { beforeEach, afterEach, describe, expect, it, jest } from '@jest/globals';
import { http, HttpResponse, delay } from 'msw';
import { server } from '../mocks/server';
import { obtenerDestinos, limpiarCacheDestinos } from '../services/destinosService';

const url = 'http://localhost/api/destinos';
const destinos = [{ id: 'paris', nombre: 'París', pais: 'Francia' }, { id: 'roma', nombre: 'Roma', pais: 'Italia' }];

// Contabilizar solicitudes reales interceptadas por MSW.
function responder(ms = 0) {
  const consulta = jest.fn(async () => {
    if (ms) await delay(ms);
    return HttpResponse.json(destinos);
  });
  server.use(http.get(url, consulta));
  return consulta;
}
beforeEach(() => limpiarCacheDestinos());
afterEach(() => limpiarCacheDestinos());

describe('Servicio REST de destinos', () => {
  it('obtiene correctamente los destinos turísticos', async () => {
    const consulta = responder();
    expect(await obtenerDestinos()).toEqual(destinos);
    expect(consulta).toHaveBeenCalledTimes(1);
  });
  it.each([404, 500])('informa un error cuando el servidor responde %i', async (status) => {
    server.use(http.get(url, () => new HttpResponse(null, { status })));
    await expect(obtenerDestinos()).rejects.toThrow(`No fue posible obtener los destinos. Error HTTP: ${status}`);
  });
  it('informa un error cuando falla la conexión', async () => {
    server.use(http.get(url, () => HttpResponse.error()));
    await expect(obtenerDestinos()).rejects.toThrow('No fue posible conectar con el servicio de destinos.');
  });
  it('respeta la cancelación con AbortController', async () => {
    const consulta = responder(50);
    const controller = new AbortController();
    const solicitud = obtenerDestinos(controller.signal);
    controller.abort();
    await expect(solicitud).rejects.toMatchObject({ name: 'AbortError' });
    expect(await obtenerDestinos()).toEqual(destinos);
    expect(consulta).toHaveBeenCalledTimes(1);
  });
  it('reutiliza los destinos almacenados en caché', async () => {
    const consulta = responder();
    expect(await obtenerDestinos()).toEqual(destinos);
    expect(await obtenerDestinos()).toEqual(destinos);
    expect(consulta).toHaveBeenCalledTimes(1);
  });
  it('comparte una solicitud pendiente entre dos consumidores', async () => {
    const consulta = responder(50);
    expect(await Promise.all([obtenerDestinos(), obtenerDestinos()])).toEqual([destinos, destinos]);
    expect(consulta).toHaveBeenCalledTimes(1);
  });
  it('permite cancelar un consumidor sin afectar a otro', async () => {
    const consulta = responder(50);
    const primero = new AbortController();
    const segundo = new AbortController();
    const a = obtenerDestinos(primero.signal);
    const b = obtenerDestinos(segundo.signal);
    primero.abort();
    await expect(a).rejects.toMatchObject({ name: 'AbortError' });
    expect(await b).toEqual(destinos);
    expect(segundo.signal.aborted).toBe(false);
    expect(consulta).toHaveBeenCalledTimes(1);
  });
});

 describe('Validación de respuestas REST', () => {
  it('rechaza JSON inválido', async () => {
    server.use(http.get(url, () => new HttpResponse('no es JSON')));
    await expect(obtenerDestinos()).rejects.toThrow('La respuesta del servicio de destinos no es válida.');
  });
  it('rechaza objetos que no son listas', async () => {
    server.use(http.get(url, () => HttpResponse.json({ destinos })));
    await expect(obtenerDestinos()).rejects.toThrow('El servicio devolvió un formato de destinos inesperado.');
  });
  it('rechaza una señal cancelada antes de consultar', async () => {
    const controller = new AbortController();
    controller.abort();
    await expect(obtenerDestinos(controller.signal)).rejects.toMatchObject({ name: 'AbortError' });
  });
  it('propaga un error al consumidor con señal activa', async () => {
    server.use(http.get(url, () => new HttpResponse(null, { status: 503 })));
    await expect(obtenerDestinos(new AbortController().signal)).rejects.toThrow('Error HTTP: 503');
  });
});
