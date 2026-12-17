import { http, HttpResponse } from 'msw'
import { server } from '../../mocks/server'
import { RUTAS, obtenerGeneros, obtenerLibro, obtenerLibros } from '../../api/bibliotecaApi'

const signal = () => new AbortController().signal

describe('API REST de la biblioteca', () => {
    test('arma las rutas: sin género o con "todos" pide todos los libros', () => {
        expect(RUTAS.libros()).toBe('/libros')
        expect(RUTAS.libros('todos')).toBe('/libros')
        expect(RUTAS.libros('ciencia-ficcion')).toBe('/libros?genero=ciencia-ficcion')
        expect(RUTAS.libro('978-956-12-0003-6')).toBe('/libros/978-956-12-0003-6')
    })

    test('obtenerGeneros', async () => {
        const generos = await obtenerGeneros(signal())
        expect(generos.map(g => g.id)).toEqual(['novela', 'fantasia', 'ciencia-ficcion', 'misterio', 'infantil'])
    })

    test('obtenerLibros de un género', async () => {
        const libros = await obtenerLibros('infantil', signal())
        expect(libros).toHaveLength(5)
        expect(libros.every(l => l.genero === 'infantil')).toBe(true)
    })

    test('obtenerLibro', async () => {
        await expect(obtenerLibro('978-956-12-0003-6', signal())).resolves.toMatchObject({ titulo: 'Rayuela' })
    })

    test('una respuesta con otra estructura se rechaza como formato inválido', async () => {
        server.use(http.get('/api/libros', () => HttpResponse.json({ resultado: 'inesperado' })))
        await expect(obtenerLibros(undefined, signal())).rejects.toMatchObject({
            tipo: 'formatoInvalido',
            message: 'Los datos recibidos no tienen la estructura esperada.',
        })
    })
})
