import { fetchConTiempoLimite } from '../../graphql/cliente'

describe('fetch del cliente Apollo', () => {
    afterEach(() => jest.restoreAllMocks())

    test('agrega un tiempo límite a la petición', async () => {
        const espia = jest.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{}'))
        await fetchConTiempoLimite('/graphql', { method: 'POST' })
        const [, opciones] = espia.mock.calls[0]
        expect(opciones.method).toBe('POST')
        expect(opciones.signal).toBeInstanceOf(AbortSignal)
    })

    test('combina el tiempo límite con la señal de cancelación de Apollo', async () => {
        const espia = jest.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{}'))
        const controlador = new AbortController()
        await fetchConTiempoLimite('/graphql', { signal: controlador.signal })
        const [, opciones] = espia.mock.calls[0]
        expect(opciones.signal.aborted).toBe(false)
        controlador.abort()
        expect(opciones.signal.aborted).toBe(true)
    })

    test('funciona sin opciones', async () => {
        const espia = jest.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('{}'))
        await fetchConTiempoLimite('/graphql')
        expect(espia.mock.calls[0][1].signal).toBeInstanceOf(AbortSignal)
    })
})
