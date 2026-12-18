import { execSync } from 'node:child_process'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { defineConfig } from 'cypress'
import libCoverage from 'istanbul-lib-coverage'

// Cobertura de las pruebas E2E: la app corre instrumentada con istanbul ("npm run dev:e2e"),
// cada prueba envía window.__coverage__ a la tarea "guardarCobertura" y al terminar
// "cypress run" se genera el reporte con nyc (configuración "nyc" de package.json).
const CARPETA_TEMPORAL = '.nyc_output'
const ARCHIVO_COBERTURA = `${CARPETA_TEMPORAL}/out.json`

// Recibe las coberturas de una prueba como texto JSON y las suma a las anteriores
function guardarCobertura(textoCoberturas) {
  const coberturas = JSON.parse(textoCoberturas)
  const mapa = libCoverage.createCoverageMap(
    existsSync(ARCHIVO_COBERTURA) ? JSON.parse(readFileSync(ARCHIVO_COBERTURA, 'utf8')) : {},
  )
  coberturas.forEach(cobertura => mapa.merge(cobertura))
  mkdirSync(CARPETA_TEMPORAL, { recursive: true })
  writeFileSync(ARCHIVO_COBERTURA, JSON.stringify(mapa.toJSON()))
  return null
}

export default defineConfig({
  e2e: {
    // Dirección de la app con "npm run dev:e2e" (Vite la sirve bajo la base del sitio publicado).
    // Con baseUrl, cy.visit('/libros') abre .../biblioteca-miguel-vargas-pfy2202/libros
    baseUrl: 'http://localhost:5173/biblioteca-miguel-vargas-pfy2202',
    viewportWidth: 1280,
    viewportHeight: 800,
    setupNodeEvents(on) {
      on('task', { guardarCobertura })

      // Solo en "cypress run": se parte sin cobertura anterior y al final se muestra el reporte
      on('before:run', () => rmSync(CARPETA_TEMPORAL, { recursive: true, force: true }))
      on('after:run', () => {
        if (existsSync(ARCHIVO_COBERTURA)) execSync('npx nyc report', { stdio: 'inherit' })
      })
    },
  },
})
