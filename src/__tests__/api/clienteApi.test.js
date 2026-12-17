import { http, HttpResponse } from 'msw'
import { server } from '../../mocks/server'
import { pedir } from '../../api/clienteApi'

// Las respuestas vienen del servidor MSW (src/mocks/handlers.js); server.use() las reemplaza en una sola prueba
const pedirSinCancelar = (ruta) => pedir(ruta, new AbortController().signal)

describe('cliente de la API REST', () => {
    test('GET /api/generos devuelve los géneros del mock', async () => {
        const datos = await pedirSinCancelar('/generos')
        expect(datos).toHaveLength(5)
        expect(datos[0]).toEqual({ id: 'novela', nombre: 'Novela', totalLibros: 12 })
    })

    test('un recurso inexistente produce un error noEncontrado con el mensaje del servidor', async () => {
        await expect(pedirSinCancelar('/libros/no-existe')).rejects.toMatchObject({
            tipo: 'noEncontrado',
            status: 404,
            message: 'El libro con ISBN "no-existe" no existe',
        })
    })

    test('un error 500 se traduce como error del servidor', async () => {
        server.use(http.get('/api/generos', () => HttpResponse.json({}, { status: 500 })))
        await expect(pedirSinCancelar('/generos')).rejects.toMatchObject({ tipo: 'servidor', status: 500 })
    })

    test('una falla de red se traduce como error de conexión', async () => {
        server.use(http.get('/api/generos', () => HttpResponse.error()))
        await expect(pedirSinCancelar('/generos')).rejects.toMatchObject({ tipo: 'red' })
    })

    test('una respuesta que no es JSON se informa como formato inválido', async () => {
        server.use(http.get('/api/generos', () => new HttpResponse('<html>', { headers: { 'Content-Type': 'text/html' } })))
        await expect(pedirSinCancelar('/generos')).rejects.toMatchObject({ tipo: 'formatoInvalido' })
    })

    test('un error HTTP con cuerpo que no es JSON igual se traduce según su estado', async () => {
        server.use(http.get('/api/generos', () => new HttpResponse('Bad Gateway', { status: 502 })))
        await expect(pedirSinCancelar('/generos')).rejects.toMatchObject({ tipo: 'servidor', status: 502 })
    })

    test('una petición cancelada se propaga sin convertirla en ErrorApi', async () => {
        const controlador = new AbortController()
        const promesa = pedir('/generos', controlador.signal)
        controlador.abort()
        await expect(promesa).rejects.toHaveProperty('name', 'AbortError')
    })
})

describe('cliente de la API REST: tiempo de espera', () => {
    afterEach(() => jest.restoreAllMocks())

    test('si se agota el tiempo de espera se informa como tiempoAgotado', async () => {
        jest.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new DOMException('Tiempo agotado', 'TimeoutError'))
        await expect(pedirSinCancelar('/generos')).rejects.toMatchObject({
            tipo: 'tiempoAgotado',
            message: 'La respuesta superó los 5 segundos de espera.',
        })
    })
})
