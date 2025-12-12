import { checkoutData } from "../../fixtures/checkoutData"
import { userData } from "../../fixtures/userData"
import { checkoutItem } from "../../support/actions/checkoutAction"
import { addItemToCart } from "../../support/actions/itemAction"
import { userLogin } from "../../support/actions/loginAction"
import { userLogout } from "../../support/actions/logoutAction"

describe('sauce Demo test2', {testIsolation: false}, () => {
    before('Loading Page', () => {
        cy.visit('/')
    })

    it('Login', () => {
        userLogin(userData.username, userData.password)
    })

    it('Selecting an item', () => {
        addItemToCart()
    })

    it('Checkout', () => {
        checkoutItem(checkoutData.firstName, checkoutData.lastName, checkoutData.postalCode)
    })

    after('Logout', () => {
        userLogout()
    })
})
