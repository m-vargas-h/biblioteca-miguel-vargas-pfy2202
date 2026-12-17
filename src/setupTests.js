import '@testing-library/jest-dom'
import { configure } from '@testing-library/react'
import { server } from './mocks/server'

// Las páginas se cargan con React.lazy: en equipos más lentos, o con muchas suites en paralelo,
// el primer render puede tardar más que el segundo por defecto de findBy/waitFor
configure({ asyncUtilTimeout: 3000 })

// Cualquier petición sin handler hace fallar la prueba: así ninguna llamada llega a un backend real
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))

// Cada prueba parte con los handlers originales
afterEach(() => server.resetHandlers())

afterAll(() => server.close())
