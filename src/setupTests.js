import '@testing-library/jest-dom'
import { configure } from '@testing-library/react'
import { server } from './mocks/server'

// Las páginas se cargan con React.lazy: en equipos más lentos, con muchas suites en paralelo o con
// --coverage (que instrumenta cada módulo), el primer render de una página puede tardar varios segundos.
// Solo es el máximo de espera de findBy/waitFor y de cada prueba: si todo responde antes, no se espera más.
configure({ asyncUtilTimeout: 10000 })
jest.setTimeout(30000)

// El estado de los préstamos (vigente / atrasado) depende de la fecha de hoy: se fija el 17 de diciembre
// de 2026 para que las pruebas den siempre el mismo resultado. Solo se simula Date; los temporizadores
// siguen siendo reales para no afectar a MSW ni a userEvent.
jest.useFakeTimers({
    now: new Date('2026-12-17T12:00:00'),
    doNotFake: [
        'hrtime', 'nextTick', 'performance', 'queueMicrotask', 'requestAnimationFrame', 'cancelAnimationFrame',
        'requestIdleCallback', 'cancelIdleCallback', 'setImmediate', 'clearImmediate',
        'setInterval', 'clearInterval', 'setTimeout', 'clearTimeout',
    ],
})

// Cualquier petición sin handler hace fallar la prueba: así ninguna llamada llega a un backend real
beforeAll(() => server.listen({ onUnhandledRequest: 'error' }))

// Cada prueba parte con los handlers originales
afterEach(() => server.resetHandlers())

afterAll(() => server.close())
