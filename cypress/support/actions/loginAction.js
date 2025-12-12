import { loginButton, password, userName } from "../pages/loginPage"

export const userLogin = (user, userPassword) => {
    cy.get(userName).type(user)
    cy.get(password).type(userPassword)
    cy.get(loginButton).click()
}