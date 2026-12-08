import { setupServer } from 'msw/node';
import { handlers } from './handlers';

// Servidor simulado para las pruebas automatizadas.
export const server = setupServer(...handlers);