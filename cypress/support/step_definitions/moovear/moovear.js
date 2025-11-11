import { Given, When, Then } from "@badeball/cypress-cucumber-preprocessor";
import { moovear } from "../../page_object/moovear/moovearPO.js";

///pasos
Given("que un usuario ingresa a la pagina de Moovear QA", () => {
    cy.visit("https://webapp-qa.dev.moovear.com/");
    moovear.getLoginMoovear().eq(0).type("usertestformoovear@gmail.com ");
    moovear.getLoginMoovear().eq(1).type("Usertest123");
    moovear.getLoginbtn().click();
    cy.wait(5000);
});
When("el usuario hace click en seccion de creacion de traslados", () => {
    moovear.getSeccionCrearTraslados().should("be.visible");
    moovear.getSeccionCrearTraslados().click();
});       
Then("el usuario puede abrir el formukario para crear un nuevo traslado", () => {
    moovear.getFormularioTraslado().should("be.visible");
    moovear.getFormularioTraslado().click();
});
Then("el usuario completa el formulario", () => {
  moovear.getEspontaneo().click();
  moovear.getCamposForm().eq(0).type("0000");
  moovear.getCamposForm().eq(1).type("Gero");
  moovear.getCamposForm().eq(2).type("Rodriguez");
  moovear.getCamposForm().eq(3).type("1111");
  moovear.getCamposForm().eq(4).type("2222");

  // Dirección origen y destino
  moovear.seleccionarDireccion(0, "Lugones 208");
  moovear.seleccionarDireccion(1, "Lugones 204");

  // click en el botón siguiente
  moovear.getBotonSiguienteActivo().should("be.visible").click();

  // Esperar que cargue el paso 2 (Dirección)
  cy.contains('2. Dirección', { timeout: 10000 }).should('be.visible');
});

Then("el usuario avanza al paso de agregar paradas y continua", () => {
  // Asegurar que estamos realmente en el paso 2
  cy.contains('2. Dirección').should('be.visible');
cy.wait(2000);
  // Clic en el botón “Siguiente” nuevo (re-renderizado)
  moovear.getBotonSiguienteActivo().should('be.visible').click({ force: true });

  // Verificar que avanzó al paso 3
  cy.contains('3. Confirmar traslado', { timeout: 10000 }).should('be.visible');
});
Then("el usuario selecciona la tarifa y continua", () => {
 moovear.getSelectDesplegable().should('be.visible').click();
cy.wait(2000);
moovear.getSelectOpciones().click({ force: true });
cy.wait(2000);
  moovear.getBotonSiguienteActivo().should('be.visible').click({ force: true });

  cy.contains('Confirmar', { timeout: 10000 }).should('be.visible').click();
});