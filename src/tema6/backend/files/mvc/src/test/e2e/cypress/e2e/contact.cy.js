describe('Formulario de contacto', () => {

  beforeEach(() => {
    cy.visit('http://localhost:8080/contact');
  });

  it('al enviar datos correctos muestra feedback positivo', () => {
    cy.get('#email').type('user@email.com');
    cy.get('#message').type('Probando Cypress.io');
    cy.get('input[value="Enviar"]').click();
    cy.contains('p', 'Gracias usuario@email.com, tu mensaje ha sido recibido.');
  });

  it('al enviar un email incorrecto da feedback sobre el mismo', () => {
    cy.get('#email').type('user');
    cy.get('#message').type('Probando Cypress.io');
    cy.get('input[value="Enviar"]').click();
    cy.contains('li', 'El formato del email es incorrecto');
  });

});