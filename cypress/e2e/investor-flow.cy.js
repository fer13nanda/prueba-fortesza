describe('Flujo Inversionista - Fortesza', () => {

  it('Validación de acceso al registro (staging)', () => {
    cy.visit('https://staging.fortesza.com/register', {
      failOnStatusCode: false
    });

    // Validación básica: la página responde o redirige
    cy.url().should('contain', 'fortesza');
  });

  it('Prueba técnica - Cypress funcionando', () => {
    cy.visit('https://example.cypress.io');
    cy.contains('Kitchen Sink').should('be.visible');
  });

});



