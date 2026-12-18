// Se carga automáticamente antes de cada archivo de pruebas E2E
import './commands'

// Cobertura E2E: se guarda una referencia a window.__coverage__ de cada página que carga la prueba
// (un cy.visit o cy.reload crea una página nueva) y al terminar la prueba se envía todo a la tarea
// "guardarCobertura" de cypress.config.js. Si la app no está instrumentada (npm run dev) no se envía nada.
const coberturas = []

beforeEach(() => {
  coberturas.length = 0
  cy.on('window:load', (ventana) => {
    if (ventana.__coverage__) coberturas.push(ventana.__coverage__)
  })
})

// Se envía como texto JSON tomado en este momento: la app sigue corriendo y sus contadores cambian,
// y Cypress rechaza un cy.task cuyos argumentos cambian entre que se pide y que se ejecuta
afterEach(() => {
  if (coberturas.length > 0) cy.task('guardarCobertura', JSON.stringify(coberturas), { log: false })
})
