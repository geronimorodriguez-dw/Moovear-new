class Moovear {

  // ======== LOGIN ========
  getLoginMoovear() {
    return cy.get('.m_46b77525.mantine-InputWrapper-root.mantine-TextInput-root');
  }

  getLoginbtn() {
    return cy.get('.m_811560b9.mantine-Button-label');
  }

  // ======== SECCIÓN DE TRASLADOS ========
  getSeccionCrearTraslados() {
    return cy.get('.tabler-icon.tabler-icon-switch-horizontal');
  }

  getFormularioTraslado() {
    return cy.get('.m_811560b9.mantine-Button-label');
  }

  // ======== FORMULARIO ========
  getCamposForm() {
    return cy.get('.modal__input.m_8fb7ebe7.mantine-Input-input.mantine-TextInput-input');
  }

  getEspontaneo() {
    return cy.get('.m_8277e082.mantine-Switch-trackLabel');
  }

  getDirecciones() {
    return cy.get('.modal__input.m_8fb7ebe7.mantine-Input-input.mantine-TextInput-input.pac-target-input');
  }

  // ======== BOTONES ========
  getClickSiguiente() {
    return cy.get('.mantine-focus-auto.mantine-active.m_77c9d27d.mantine-Button-root.m_87cf2631.mantine-UnstyledButton-root');
  }

  // ======== GOOGLE AUTOCOMPLETE ========
  /**
   * Escribe una dirección y selecciona la primera sugerencia del autocompletado de Google Places.
   * @param {number} index - Índice del campo de dirección (0 para origen, 1 para destino, etc.)
   * @param {string} texto - Dirección a escribir.
   */
seleccionarDireccion(index, texto) {
  // Escribimos la dirección con un delay pequeño
  this.getDirecciones().eq(index).clear().type(texto, { delay: 150 });

  // Esperamos un instante para que carguen las sugerencias
  cy.wait(1500);

  // Buscamos las sugerencias nuevamente (para evitar el re-render error)
  cy.get('.pac-item', { timeout: 10000 })
    .should('exist')
    .should('be.visible')
    .first()
    .click({ force: true }); // Forzamos por si hay un overlay invisible
}
getBotonSiguienteActivo() {
  // Espera que el botón esté visible en el DOM (hasta 10 segundos)
  return cy.contains('button span', 'Siguiente', { timeout: 10000 })
           .should('be.visible')
           .parents('button')
           .first();
}
getDropdown() {
  return cy.get('button.mantine-Select-input');
}

getDropdownItem() {
  return cy.get('.mantine-Select-item');
}
 // ====== SELECT DESPLEGABLE ======
  getSelectDesplegable() {
    // Click para abrir el dropdown
    return cy.get('[class="modal__input m_8fb7ebe7 mantine-Input-input mantine-Select-input"]');
  }

  getSelectOpciones() {
    // Opciones dentro del dropdown
    return cy.contains('div.mantine-Select-option', 'Tarifa Catorce');

  }



}

export const moovear = new Moovear();