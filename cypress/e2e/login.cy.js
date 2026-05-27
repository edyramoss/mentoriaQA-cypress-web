/// <reference types="cypress" />

describe('Login', () => {
    it('Login com Sucesso', () => {
        cy.visit('https://automationpratice.com.br/login')
        cy.get('#user').type('teste@teste.com.br')
        cy.get('#password').type('123456')
        cy.get('#btnLogin').click()
        cy.get('#swal2-title').should('have.text', 'Login realizado')
    })
    it('Login com Email Inválido', () => {
        cy.visit('https://automationpratice.com.br/login')
        cy.get('#user').type('teste.teste.com.br')
        cy.get('#password').type('654321')
        cy.get('#btnLogin').click()
        cy.get('.invalid_input').should('have.text', 'E-mail inválido.')
    })
    it('Login com Senha Incorreta', () => {
        cy.visit('https://automationpratice.com.br/login')
        cy.get('#user').type('teste@teste.com.br')
        cy.get('#password').type('654')
        cy.get('#btnLogin').click()
        cy.get('.invalid_input').should('have.text', 'Senha inválida.')
    })
    it('Login com Campos Vazios', () => {
        cy.visit('https://automationpratice.com.br/login')
        cy.get('#btnLogin').click()
        cy.get('.invalid_input').should('have.text', 'E-mail inválido.')
    })
})