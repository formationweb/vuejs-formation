const API = "https://jsonplaceholder.typicode.com/users";

describe('Page utilisateurs', () => {
    beforeEach(() => {
        cy.intercept('GET', API, { fixture: 'users.json' }).as('getUsers')
        cy.visit('/',{
            onBeforeLoad: (window) => window.localStorage.setItem('vuejs', 'faketoken')
        })
        cy.wait('@getUsers')
    })

    it('afffiche bien la liste users', () => {
        cy.get('article').should('have.length', 2)
    })

    it('Créer utilisateur', () => {
         cy.intercept('POST', API, (req) => {
            req.reply({
                statusCode: 201,
                body: {
                    id: 3,
                    ...req.body // ce qui est envoyé par la requête donc le form
                }
            })
         }).as('createUser')

         cy.get('#email').type('ana@gmail.com')
         cy.get('#name').type('Ana')
         cy.get('#btn-create').click()

         cy.wait('@createUser')

         cy.get('article').should('have.length', 3)
         cy.contains('article', 'Ana').should('be.visible')
    })
})