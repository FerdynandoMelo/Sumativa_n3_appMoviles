describe('Pruebas End-to-End de ComoEnCasa 2.0', () => {

  beforeEach(() => {
    cy.visit('http://localhost:8100/');
    cy.wait(500);
  });

  function ingresar(usuario: string, contrasena: string) {
    if (usuario) {
      cy.get("ion-input").eq(0).type(usuario);
    }
    if (contrasena) {
      cy.get("ion-input").eq(1).type(contrasena);
    }
    cy.get("ion-button").contains('Ingresar').click();
    cy.wait(1000);
  }

  it('1. Carga correcta de la pantalla de Login', () => {
    cy.contains('¡ComoEnCasa 2.0!');
    cy.contains('Ingresa tus credenciales de acceso');
    cy.get("ion-input").should('have.length', 2);
    cy.get("ion-button").contains('Ingresar').should('be.visible');
  });

  it('2. Validación: Intento de login con campos vacíos', () => {
    cy.get("ion-button").contains('Ingresar').click();
    cy.wait(500);
    
    cy.contains('Ingresa tus credenciales de acceso');
    cy.get('ion-text[color="danger"]').should('be.visible');
  });

  it('3. Validación: Intento de login con contraseña incorrecta', () => {
    ingresar("admin", "9999");
    
    cy.contains('Ingresa tus credenciales de acceso');
    cy.get('ion-text[color="danger"]').should('be.visible');
  });

  it('4. Login exitoso y renderizado de tabs', () => {
    ingresar("admin", "1234");
    
    cy.contains('VISTA GENERAL');
    cy.get("ion-tab-button").should('have.length', 3);
    
    cy.get("ion-tab-button").eq(0).should('contain.text', 'Menú');
    cy.get("ion-tab-button").eq(1).should('contain.text', 'Pedidos');
    cy.get("ion-tab-button").eq(2).should('contain.text', 'Ajustes');
  });

  it('5. Navegación e interacción con el Menú (Tab 1)', () => {
    ingresar("admin", "1234");
    
    cy.contains('Sugerencias del Chef');
    cy.get('ion-icon[name="cart-outline"]').first().click({ force: true });
    cy.wait(500);
  });

  it('6. Revisión del Carrito de Pedidos (Tab 2)', () => {
    ingresar("admin", "1234");
    
    cy.get("ion-tab-button").eq(1).click();
    cy.wait(500);
    
    cy.contains('Tu Carrito de Pedidos');
    
    cy.get('body').then(($body) => {
      if ($body.text().includes('Aún no has agregado sugerencias')) {
        cy.get('ion-icon[name="basket-outline"]').should('be.visible');
      } else {
        cy.contains('Artículos seleccionados listos para despachar a Buin:');
        cy.get('ion-button').contains('Confirmar Pedido y Enviar a Cocina').should('be.visible');
      }
    });
  });

  it('7. Ajustes de Perfil y Cierre de Sesión (Tab 3)', () => {
    ingresar("admin", "1234");
    
    cy.get("ion-tab-button").eq(2).click();
    cy.wait(500);
    
    cy.contains('Ajustes de Perfil');
    cy.contains('Nombre de Usuario');
    
    cy.get('ion-button').contains('Cerrar Sesión').first().click();
    cy.wait(500);
    
    cy.contains('Ingresa tus credenciales de acceso');
  });

});