import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { createInstrumenter } from 'istanbul-lib-instrument'
import { defineConfig } from 'vite'

// Archivos de src que no se miden en las pruebas E2E (código de pruebas y servidor mock de Node)
const NO_INSTRUMENTAR = /\/src\/(__tests__|test-utils)\/|\/src\/setupTests\.js$|\/src\/mocks\/server\.js$/

// Plugin que instrumenta con istanbul los archivos .js y .jsx de src para medir la cobertura E2E.
// Se aplica antes que el plugin de React (enforce: 'pre'), sobre el código fuente con JSX:
// así cada contador de cobertura queda en la línea real del archivo. Los contadores se acumulan
// en window.__coverage__, que Cypress envía a nyc al terminar cada prueba.
function istanbulE2E() {
  const instrumentador = createInstrumenter({
    esModules: true,
    coverageGlobalScope: 'globalThis',
    coverageGlobalScopeFunc: false,
    produceSourceMap: true,
    parserPlugins: ['jsx'],
  })

  // Carpeta src del proyecto (Vite entrega las rutas con "/", también en Windows)
  let carpetaSrc

  return {
    name: 'istanbul-e2e',
    enforce: 'pre',
    configResolved(config) {
      carpetaSrc = `${config.root}/src/`
    },
    transform(codigo, id) {
      const archivo = id.split('?')[0]
      if (!archivo.startsWith(carpetaSrc) || !/\.jsx?$/.test(archivo) || NO_INSTRUMENTAR.test(archivo)) return null
      return { code: instrumentador.instrumentSync(codigo, archivo), map: instrumentador.lastSourceMap() }
    },
  }
}

// Configuración de Vite: https://vite.dev/config/
// Con "npm run dev:e2e" (modo e2e) el código se instrumenta para medir la cobertura de Cypress;
// "npm run dev" y el build no se instrumentan. En modo e2e también se desactiva la recarga en
// caliente (HMR): agrega código de Fast Refresh a cada componente y no se usa durante las pruebas.
export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), mode === 'e2e' && istanbulE2E()],
  server: mode === 'e2e' ? { hmr: false } : {},
  base: '/biblioteca-miguel-vargas-pfy2202/',
}))
