describe('Pruebas End-to-End de ComoEnCasa 2.0', () => {

  beforeEach(() => {
    cy.clearLocalStorage();
    cy.clearCookies();
    cy.visit('http://localhost:8100/');
  });

  function ingresar(usuario: string, contrasena: string) {
    cy.get("ion-input").eq(0).find("input").clear().type(usuario);
    cy.get("ion-input").eq(1).find("input").clear().type(contrasena);
    cy.get("ion-button").contains('Ingresar').click();
  }

  it('1. Carga correcta de la pantalla de Login', () => {
    cy.contains('¡ComoEnCasa 2.0!').should('be.visible');
  });

  it('2. Validación: Intento de login con campos vacíos', () => {
    cy.get("ion-button").contains('Ingresar').click();
    cy.get('ion-text[color="danger"]').should('be.visible');
  });

  it('3. Validación: Intento de login con contraseña incorrecta', () => {
    ingresar("admin", "9999");
    cy.get('ion-text[color="danger"]').should('be.visible');
  });

  it('4. Login exitoso y renderizado de tabs', () => {
    ingresar("user", "1234");
    cy.contains('VISTA GENERAL', { timeout: 15000 }).should('be.visible');
    cy.get("ion-tab-button").should('have.length', 3);
  });

it('5. Navegación e interacción con el Menú', () => {
    ingresar("user", "1234");
    cy.contains('Sugerencias del Chef', { timeout: 15000 }).should('be.visible');
    cy.get('ion-icon[name="cart-outline"]').should('exist').first().click({ force: true });
  });

it('6. Revisión del Carrito de Pedidos', () => {
    ingresar("user", "1234");
    cy.get('ion-tab-button[tab="servicios"]', { includeShadowDom: true, timeout: 20000 })
      .should('be.visible')
      .click({ force: true });
    cy.contains('Pedidos', { timeout: 20000, includeShadowDom: true }).should('be.visible');
  });

it('7. Ajustes de Perfil y Cierre de Sesión', () => {
    ingresar("user", "1234");
    cy.visit('http://localhost:8100/home/perfil');
    cy.get('app-perfil', { timeout: 15000 }).should('be.visible');
    cy.document().then((doc) => {
        const btn = doc.querySelector('ion-button[color="danger"]');
        if (btn) {
            (btn as HTMLElement).click();
        } else {
            throw new Error('El botón de cerrar sesión no fue encontrado en el DOM');
        }
    });
    cy.url({ timeout: 10000 }).should('include', '/login');
  });
});