
describe('HTTP Request GET', () => {
    it('Get request', () => {
        cy.request({
            method: 'GET',
            url: 'https://automationexercise.com/api/productsList'
        }).then((reponse) => {
            expect(reponse.status).to.eq(200)
            cy.log('Products: ' + reponse.body)
        })
    })

    it('GET request2', () => {
        cy.request({
            method: 'GET',
            url: 'https://automationexercise.com/api/productsList'
        }).its('status').should('eq', 200)
    })

    it('GET request3', () => {
        cy.request({
            method: 'GET',
            url: 'https://automationexercise.com/api/productsList'
        }).then((response) => {
            expect(response.status).to.eq(200)
            cy.log('Products: ' + response.body)
            cy.log('Response Code: ' + response.status)

            if (typeof response.body === 'string') {
                response.body = JSON.parse(response.body)
            } else {
                cy.log('Response is not a string')
            }
            cy.log('Product 01: ' + JSON.stringify(response.body.products[0]))
            cy.log('Category: ' + JSON.stringify(response.body.products[0].category.category))
        })
    })

    it('GET request4', () => {
        cy.fixture('apiData/productList').then((data) => {
            cy.request({
            method: 'GET',
            url: 'https://automationexercise.com/api/productsList'
        })
        }).then((response) => {
            const body = response.body === 'string' ? JSON.parse(response.body) : response.body
            const products = body.products

            if (!products) {
                cy.log('undefined')
                console.log('Response Body:', body)
                return
            } 

            expect(response.status).to.eq(200)
            expect(body).to.deep.equal(data)
            expect(products[0]).to.deep.equal(data.products[0])

            cy.log('Products: ' + response.body)
            cy.log('Response Code: ' + response.status)
            cy.log('Product 01: ' + JSON.stringify(products[0]))
            cy.log('Category: ' + JSON.stringify(products[0].category.category))
        })
    })

})