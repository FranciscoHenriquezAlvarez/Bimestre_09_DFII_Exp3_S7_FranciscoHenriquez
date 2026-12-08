/* eslint-disable no-undef */
const base = '/Bimestre_09_DFII_Exp3_S7_FranciscoHenriquez/';

describe('MundoViajes — flujos E2E con MSW', () => {
  beforeEach(() => {
    cy.visit(base);
    cy.contains('h1', 'Bienvenidos a MundoViajes').should('be.visible');
  });

  it('explora el catálogo REST desde la página de inicio', () => {
    cy.contains('a', 'Explorar destinos').click();
    cy.location('pathname').should('eq', `${base}destinos`);

    cy.get('article.destino-card').should('have.length', 4);

    ['París', 'Roma', 'Tokio', 'Cancún'].forEach((nombre) => {
      cy.contains('h2', nombre).should('be.visible');
    });
  });

  it('consulta vuelos y hoteles GraphQL de París y vuelve al catálogo', () => {
    cy.contains('a', 'Explorar destinos').click();

    cy.contains('article', 'París')
      .contains('a', 'Ver vuelos y hoteles')
      .click();

    cy.location('pathname').should('eq', `${base}destinos/paris`);

    cy.contains('h1', 'Vuelos y hoteles en París')
      .should('be.visible');

    cy.get('section[aria-labelledby="titulo-vuelos"]').within(() => {
      cy.contains('Air France').should('be.visible');
      cy.contains('12 asientos disponibles').should('be.visible');
    });

    cy.get('section[aria-labelledby="titulo-hoteles"]')
      .find('article')
      .should('have.length', 2);

    cy.contains('a', 'Volver a destinos').click();

    cy.get('article.destino-card').should('have.length', 4);
  });

  it('selecciona otro destino y verifica que cambian los resultados', () => {
    cy.contains('nav a', 'Destinos').click();

    cy.contains('article', 'Roma')
      .contains('a', 'Ver vuelos y hoteles')
      .click();

    cy.location('pathname').should('eq', `${base}destinos/roma`);

    cy.contains('h1', 'Vuelos y hoteles en Roma')
      .should('be.visible');

    cy.get('section[aria-labelledby="titulo-vuelos"]').within(() => {
      cy.get('article').should('have.length', 2);

      cy.contains('h3', 'Iberia').should('be.visible');
      cy.contains('h3', 'Air France').should('be.visible');

      cy.contains('15 asientos disponibles').should('be.visible');
      cy.contains('6 asientos disponibles').should('be.visible');

      cy.contains('h3', 'LATAM Airlines').should('not.exist');
    });

    cy.get('section[aria-labelledby="titulo-hoteles"]').within(() => {
      cy.get('article').should('have.length', 2);

      cy.contains('h3', 'Hotel Artemide').should('be.visible');
      cy.contains('h3', 'Rome Cavalieri').should('be.visible');

      cy.contains('h3', 'Hotel Eiffel Seine').should('not.exist');
    });
  });

  it('cambia el tema, recarga y conserva la preferencia', () => {
    cy.get('button[aria-label="Activar modo oscuro"]').click();

    cy.get('html').should('have.attr', 'data-theme', 'dark');

    cy.reload();

    cy.get('html').should('have.attr', 'data-theme', 'dark');

    cy.get('button[aria-label="Activar modo claro"]').click();

    cy.get('html').should('have.attr', 'data-theme', 'light');
  });

  it('recupera la navegación desde un destino inexistente', () => {
    cy.visit(`${base}destinos/no-existe`);

    cy.contains('h1', 'Destino no encontrado')
      .should('be.visible');

    cy.contains('a', 'Volver a destinos').click();

    cy.get('article.destino-card').should('have.length', 4);
  });
});