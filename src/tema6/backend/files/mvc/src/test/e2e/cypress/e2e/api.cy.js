describe('Web estadísticas', () => {

  beforeEach(() => {
    cy.visit('http://localhost:8080/index.html');
    cy.get('#username').type('admin');
    cy.get('#password').type('prd-password');
    cy.contains('button', 'Entrar').click();
    cy.contains('Sesión iniciada.');
  });

  it('Navegación por secciones', () => {
    cy.contains('Nosotros').click();
    cy.url().should('include', '#about');
    cy.contains('Productos').click();
    cy.url().should('include', '#products');
    cy.contains('Contacto').click();
    cy.url().should('include', '#contact');
    cy.contains('Estadísticas').click();
    cy.url().should('include', '#stats');
  });

  it('Obtener estadísticas', () => {
    cy.contains('Estadísticas').click();
    cy.get('#counter-input').type('about');
    cy.contains('Valor').click();
    cy.contains('El valor de "nosotros" es: ');
    cy.get('#counter-input').clear().type('stats');
    cy.contains('Valor').click();
    cy.contains('El valor de "estadisticas" es: ');
  });

  it('Borrar estadísticas', () => {
    cy.contains('Estadísticas').click();
    cy.get('#counter-input').type('about');
    cy.contains('Borrar').click();
    cy.contains('Contador "nosotros" borrado.');
    cy.get('#counter-input').clear().type('stats');
    cy.contains('Borrar').click();
    cy.contains('Contador "estadisticas" borrado.');
  });  

});