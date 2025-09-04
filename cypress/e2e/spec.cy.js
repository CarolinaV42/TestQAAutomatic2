 describe('Resgistro Automatizado', () => {

    beforeEach( () => {
        cy.visit('https://ticketazo.com.ar/auth/registerUser')

    })

    it('Happy Path', () => {
      cy.get('[data-cy="input-nombres"]').type('Carolina')
      cy.get('.grid > :nth-child(2) > .relative > .inline-flex').type('Valles')
      cy.get('[data-cy="input-telefono"]').type('3517333222')
      cy.get('[data-cy="input-dni"]').type('37318254')
      cy.get('[data-cy="select-provincia"]').type('Córdoba{enter}')
      cy.get('[data-cy="select-localidad"]').type('Córdoba{enter}')
      cy.get('[data-cy="input-fecha-nacimiento"]').click()
      cy.contains('dd').type(11)
      cy.contains('mm').type(12)
      cy.contains('aaaa').type(1992)   
      cy.get('[data-cy="input-email"]').type('carolina@gmail.com')
      cy.get('[data-cy="input-confirmar-email"]').type('carolina@gmail.com')
      cy.get('[data-cy="input-password"]').type('Hola1234+')
      cy.get('[data-cy="input-repetir-password"]').type('Hola1234+')
      cy.get('[data-cy="btn-registrarse"]').click()
      
      cy.wait(2000)

    


    } )

    it('Error Email',()=> {
      cy.get('[data-cy="input-nombres"]').type('Carolina')
      cy.get('.grid > :nth-child(2) > .relative > .inline-flex').type('Valles')
      cy.get('[data-cy="input-telefono"]').type('3517333222')
      cy.get('[data-cy="input-dni"]').type('37318254')
      cy.get('[data-cy="select-provincia"]').type('Córdoba{enter}')
      cy.get('[data-cy="select-localidad"]').type('Córdoba{enter}')
      cy.get('[data-cy="input-fecha-nacimiento"]').click()
      cy.contains('dd').type(11)
      cy.contains('mm').type(12)
      cy.contains('aaaa').type(1992)   
      cy.get('[data-cy="input-email"]').type('Lavacalola@gmail.com')
      cy.get('[data-cy="input-confirmar-email"]').type('Lalola@gmail.com')
      cy.get('[data-cy="input-password"]').type('Hola1234+')
      cy.get('[data-cy="input-repetir-password"]').type('Hola1234+')
      cy.get('[data-cy="btn-registrarse"]').click()
      cy.contains('Los correos electrónicos no coinciden').should('be.visible')

      cy.wait(2000)

    })

    it('Error Contraseñas', () => {
      cy.get('[data-cy="input-nombres"]').type('Carolina')
      cy.get('.grid > :nth-child(2) > .relative > .inline-flex').type('Valles')
      cy.get('[data-cy="input-telefono"]').type('3517333222')
      cy.get('[data-cy="input-dni"]').type('37318254')
      cy.get('[data-cy="select-provincia"]').type('Córdoba{enter}')
      cy.get('[data-cy="select-localidad"]').type('Córdoba{enter}')
      cy.get('[data-cy="input-fecha-nacimiento"]').click()
      cy.contains('dd').type(11)
      cy.contains('mm').type(12)
      cy.contains('aaaa').type(1992)   
      cy.get('[data-cy="input-email"]').type('carolina@gmail.com')
      cy.get('[data-cy="input-confirmar-email"]').type('carolina@gmail.com')
      cy.get('[data-cy="input-password"]').type('Hola123+')
      cy.get('[data-cy="input-repetir-password"]').type('Hola1234')
      cy.get('[data-cy="btn-registrarse"]').click()
      cy.contains('Las contraseñas no coinciden').should('be.visible')
      
      cy.wait(2000)

})
})