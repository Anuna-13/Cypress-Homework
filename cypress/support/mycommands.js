Cypress.Commands.add("login", (email,password)=>{
cy.contains('Signup / Login').click()
// 1. Launch browser
// 2. Navigate to url 'http://automationexercise.com'
// 3. Verify that home page is visible successfully
// 4. Click on 'Signup / Login' button
// 5. Verify 'Login to your account' is visible
    cy.contains('Login to your account').should('be.visible')
// 6. Enter correct email address and password
    cy.get('[data-qa="login-email"]').type(email)
    cy.get('[data-qa="login-password"]').type(password)
// 7. Click 'login' button
    cy.get('[data-qa="login-button"]').click()
})
Cypress.Commands.add("loginHomework11", (username, password)=>{
        cy.contains('Login or register').click()
        cy.contains('.maintext','Account Login').should('be.visible')
        cy.get('#loginFrm_loginname').type(username)
        cy.get('#loginFrm_password').type(password)
        cy.contains('button','Login').click()
        cy.contains('#customer_menu_top','Anuna').should('be.visible')
})