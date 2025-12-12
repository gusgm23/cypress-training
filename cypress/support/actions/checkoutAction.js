import { backHomeBtn, checkoutBtn, continueBtn, description, finishBtn, firstName, lastName, postalCode, price, summaryInfo, textThankYou } from "../pages/checkoutPage"

export const checkoutItem = () => {
    cy.get(checkoutBtn).click()
    cy.get(firstName).type(firstName)
    cy.get(lastName).type(lastName)
    cy.get(postalCode).type(postalCode)
    cy.get(continueBtn).click()
    cy.get(description).should('be.visible')
    cy.get(price).should('be.visible')
    cy.get(finishBtn).click()
    cy.get(textThankYou).should('be.visible')
    cy.get(backHomeBtn).click()
}

export const goBackHome = () => {
    cy.get(backHomeBtn).click()
}