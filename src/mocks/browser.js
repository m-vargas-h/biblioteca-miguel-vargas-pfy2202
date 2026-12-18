import { setupWorker } from 'msw/browser'
import { handlers } from './handlers'

export const worker = setupWorker(...handlers)

// Utilidades de MSW para que las pruebas E2E de Cypress creen respuestas simuladas con la misma
// instancia de MSW que usa la app (ver cy.simularRespuesta en cypress/support/commands.js)
export { graphql, http, HttpResponse } from 'msw'
