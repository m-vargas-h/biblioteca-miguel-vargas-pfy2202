import { defineConfig } from 'cypress'

export default defineConfig({
  e2e: {
    // Dirección de la app con "npm run dev" (Vite la sirve bajo la base del sitio publicado).
    // Con baseUrl, cy.visit('/libros') abre .../biblioteca-miguel-vargas-pfy2202/libros
    baseUrl: 'http://localhost:5173/biblioteca-miguel-vargas-pfy2202',
    viewportWidth: 1280,
    viewportHeight: 800,
  },
})
