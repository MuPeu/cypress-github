describe('template spec', () => {
  it('Login não existente, no GitHub', () => {
    cy.viewport(1440, 900)
    cy.visit('https://github.com/login')

    cy.get('[name="login"]').type('generico@gmail.com')
    cy.get('[name="password"]').type('1234')

    cy.get('[name="commit"]').click()

    cy.contains('Incorrect username or password.')
  })
})