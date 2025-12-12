describe('sauce Demo test1', {testIsolation: false}, () => {
    before('Loading Page', () => {
        cy.visit('https://www.saucedemo.com/')
    })

    it('passes', () => {
        cy.get('#user-name').type('standard_user'),
        cy.get('#password').type('secret_sauce'),
        cy.get('#login-button').click()
    })

    it('Logout', () => {
        cy.get('#react-burger-menu-btn').click(),
        cy.get('#logout_sidebar_link').click()
    })

});

