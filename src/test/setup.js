import '@testing-library/jest-dom';

import {
  beforeAll,
  afterEach,
  afterAll,
} from '@jest/globals';

import { cleanup } from '@testing-library/react';

import { server } from '../mocks/server';

// Iniciar MSW antes de ejecutar las pruebas.
beforeAll(() => {
  server.listen({
    onUnhandledRequest: 'error',
  });
});

// Limpiar el entorno después de cada prueba.
afterEach(() => {
  cleanup();
  server.resetHandlers();
});

// Cerrar el servidor al finalizar las pruebas.
afterAll(() => {
  server.close();
});