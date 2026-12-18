// Comandos personalizados de Cypress para las pruebas E2E de Lecturas para Todos

// Busca elementos por su atributo data-testid (selector resistente a cambios de estilos o textos).
// Uso: cy.porTestId('tarjeta-libro')
Cypress.Commands.add('porTestId', (testId) => cy.get(`[data-testid="${testId}"]`))

// Reemplaza la respuesta del backend mock (MSW) en el navegador para las peticiones que coincidan.
// Dentro de Cypress la app expone MSW como window.msw ({ worker, http, graphql, HttpResponse }):
// "crearHandler" recibe esas utilidades y devuelve el handler, así se usa la misma instancia de MSW que la app.
// Uso: cy.simularRespuesta(({ http, HttpResponse }) => http.get('/api/libros', () => HttpResponse.error(), { once: true }))
Cypress.Commands.add('simularRespuesta', (crearHandler) => {
  cy.window().its('msw').then((msw) => {
    msw.worker.use(crearHandler(msw))
  })
})

// Abre el detalle de un libro y espera sus datos (REST) y sus préstamos (GraphQL).
// Uso: cy.abrirLibro('978-956-12-0003-6')
Cypress.Commands.add('abrirLibro', (isbn) => {
  cy.visit(`/libros/${isbn}`)
  cy.porTestId('detalle-libro').should('be.visible')
  cy.contains('Cargando préstamos...').should('not.exist')
})
