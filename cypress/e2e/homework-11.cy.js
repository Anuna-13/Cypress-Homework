describe ("My Account",()=>{
    it("Edit Account Details",()=>{
        //1. Open the website and log in
        cy.visit("https://automationteststore.com/")
        cy.loginHomework11('Anuna', 'Ana1234.')
        //2.Edit account details
        cy.get('.side_account_list').contains('Edit account details').should('be.visible').click()
        cy.contains('.maintext','My Account Information').should('be.visible')
        //3. Update the phone number
        cy.get('#AccountFrm_telephone').type('+995555123456')
        cy.contains('button','Continue').click()
        //4. Verify that the phone number was updated
        cy.get('.alert').contains('Success: Your account has been successfully updated').should('be.visible')
        cy.get('.side_account_list').contains('Edit account details').should('be.visible').click()
        cy.get('#AccountFrm_telephone').should('have.value','+995555123456')
        //5.Restore the original phone number
        cy.get('#AccountFrm_telephone').clear()
        cy.contains('button','Continue').click()
        cy.get('.side_account_list').contains('Manage Address Book').should('be.visible').click()
        cy.contains('.maintext','Address Book').should('be.visible')
        //6. Edit the existing address
        cy.contains('button','Edit').should('be.visible').click()
        cy.get('#AddressFrm_address_2').type("Rustaveli 1")
        cy.contains('button','Continue').click()
        //7. Verify that the address was updated
        cy.get('.alert').contains('Your address has been successfully updated').should('be.visible')
        cy.get('address').should('include.text', "Rustaveli 1")
        cy.contains('button','Edit').should('be.visible').click()
        //8. Restore the original address
        cy.get('#AddressFrm_address_2').clear()
        cy.contains('button','Continue').click()
        //9. Change the password
        cy.get('.side_account_list').contains('Change password').should('be.visible').click()
        cy.contains('#PasswordFrm',"To update your password, please provide current and new password details").should('be.visible')
        cy.get('#PasswordFrm_current_password').type('Ana1234.')
        cy.get('#PasswordFrm_password').type('Anuna1234.')
        cy.get('#PasswordFrm_confirm').type('Anuna1234.')
        cy.contains('button','Continue').click()
        //10. Verify that the password was changed
        cy.get('.alert').contains('Success: Your password has been successfully updated.').should('be.visible')
        cy.get('.side_account_list').contains('Change password').should('be.visible').click()
        //11. Restore the original password
        cy.get('#PasswordFrm_current_password').type('Anuna1234.')
        cy.get('#PasswordFrm_password').type('Ana1234.')
        cy.get('#PasswordFrm_confirm').type('Ana1234.')
        cy.contains('button','Continue').click()
        cy.get('.alert').contains('Success: Your password has been successfully updated.').should('be.visible')
        //12. Log out 
        cy.get('.side_account_list').contains('Logoff').should('be.visible').click() 
        cy.contains('.maintext','Account Logout').should('be.visible')
        //13. Return to the login page
        cy.contains('Login or register').click() 
})
})
