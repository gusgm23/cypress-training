describe('Intercept Examples', () => {
    it('Intercept request - wait', () => {
        cy.intercept({
            method: 'GET',
            url: 'https://automationexercise.com/products'
        }).as('products')
        cy.visit('https://automationexercise.com/')
        cy.get('[href="/products"]').click()
        cy.wait('@products').then((interception) => {
            expect(interception.response.statusCode).to.eq(200)
        })
    })

    it('Intercep Request - action', () => {
        cy.intercept('GET', 'https://automationexercise.com/api/productsList').as('products')
        cy.visit('https://automationexercise.com/')
        cy.get('[href="/api_list"]').first().click()
        cy.get('[data-toggle="collapse"]').first().click()
        cy.get('[href*="/productsList"]').first().invoke('removeAttr', 'target').click()
        cy.wait('@products').then((interception) => {
            expect(interception.response.statusCode).to.eq(200)
            const body = typeof interception.response.body === 'string' ? JSON.parse(interception.response.body) : interception.response.body
            
            expect(body.products[0].id).to.eq(1)
            expect(body.products[0].name).to.eq('Blue Top')
        })
    })

    it.only('Intercept - using fixture', () => {
        cy.fixture('apiData/productListComplete.json').then((expected) => {
            cy.intercept(
                'GET',
                'https://automationexercise.com/api/productsList', 
                { fixture: 'apiData/productList.json'}
            ).as('products')
            cy.visit('https://automationexercise.com/')
            cy.get('[href="/api_list"]').first().click()
            cy.get('[data-toggle="collapse"]').first().click()
            cy.get('[href*="/productsList"]').first().invoke('removeAttr', 'target').click() //In Cypress, to open in same tab is necessary to remove target attribute
            cy.wait('@products').then((interception) => {
                expect(interception.response.statusCode).to.eq(200)
                expect(interception.response.body.products.length).to.equal(34)
                expect(interception.response.body).to.deep.equal(expected)
            })
        })
    })

})