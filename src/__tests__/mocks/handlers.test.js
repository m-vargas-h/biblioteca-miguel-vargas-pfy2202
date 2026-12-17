import { MAX_LIBROS_POR_GENERO } from '../../constants/biblioteca'
import { libros } from '../../mocks/datos/libros'
import { prestamos } from '../../mocks/datos/prestamos'

// Prueba el backend mock directamente con fetch: REST en /api y GraphQL en /graphql
const getJson = async (ruta) => {
    const respuesta = await fetch(ruta)
    return { status: respuesta.status, cuerpo: await respuesta.json() }
}

const graphql = async (operationName, query, variables = {}) => {
    const respuesta = await fetch('/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ operationName, query, variables }),
    })
    return respuesta.json()
}

describe('backend mock REST', () => {
    test('GET /api/generos cuenta los libros de cada género', async () => {
        const { cuerpo } = await getJson('/api/generos')
        expect(cuerpo.find(g => g.id === 'novela').totalLibros).toBe(12)
        expect(cuerpo.reduce((total, g) => total + g.totalLibros, 0)).toBe(libros.length)
    })

    test('GET /api/libros entrega como máximo 10 libros por género', async () => {
        const { cuerpo } = await getJson('/api/libros')
        expect(cuerpo.filter(l => l.genero === 'novela')).toHaveLength(MAX_LIBROS_POR_GENERO)
        expect(cuerpo).toHaveLength(36)
    })

    test('GET /api/libros?genero= filtra y limita a 10', async () => {
        const { cuerpo } = await getJson('/api/libros?genero=novela')
        expect(cuerpo).toHaveLength(MAX_LIBROS_POR_GENERO)
        expect(cuerpo.every(l => l.genero === 'novela')).toBe(true)
    })

    test('GET /api/libros con un género inexistente responde 404', async () => {
        const { status, cuerpo } = await getJson('/api/libros?genero=terror')
        expect(status).toBe(404)
        expect(cuerpo.mensaje).toBe('El género "terror" no existe')
    })

    test('las copias prestadas son los préstamos sin devolver', async () => {
        // Rayuela: 2 copias y 2 préstamos activos (más uno devuelto)
        const { cuerpo } = await getJson('/api/libros/978-956-12-0003-6')
        expect(cuerpo).toMatchObject({ copiasTotales: 2, copiasPrestadas: 2, copiasDisponibles: 0 })
        expect(cuerpo).not.toHaveProperty('copias')
    })

    test('GET /api/libros/:isbn inexistente responde 404', async () => {
        const { status } = await getJson('/api/libros/000')
        expect(status).toBe(404)
    })
})

describe('backend mock GraphQL', () => {
    test('ObtenerUsuarios entrega cada usuario con sus préstamos del más reciente al más antiguo', async () => {
        const { data } = await graphql('ObtenerUsuarios', 'query ObtenerUsuarios { usuarios { id } }')
        expect(data.usuarios).toHaveLength(10)
        const camila = data.usuarios[0]
        expect(camila).toMatchObject({ __typename: 'Usuario', nombre: 'Camila Rojas' })
        expect(camila.prestamos.map(p => p.fechaPrestamo)).toEqual(['2026-12-05', '2026-12-02', '2026-11-04'])
        expect(camila.prestamos[0].libro).toEqual({ __typename: 'Libro', isbn: '978-956-12-0013-5', titulo: 'El Hobbit', autor: 'J. R. R. Tolkien' })
    })

    test('ObtenerUsuario entrega un usuario o un error NOT_FOUND', async () => {
        const encontrado = await graphql('ObtenerUsuario', 'query ObtenerUsuario($id: ID!) { usuario(id: $id) { id } }', { id: 'u03' })
        expect(encontrado.data.usuario.nombre).toBe('Valentina Muñoz')

        const noEncontrado = await graphql('ObtenerUsuario', 'query ObtenerUsuario($id: ID!) { usuario(id: $id) { id } }', { id: 'u99' })
        expect(noEncontrado.errors[0]).toMatchObject({ message: 'El usuario "u99" no existe', extensions: { code: 'NOT_FOUND' } })
    })

    test('ObtenerPrestamosActivos entrega todos los préstamos sin devolver con su usuario', async () => {
        const { data } = await graphql('ObtenerPrestamosActivos', 'query ObtenerPrestamosActivos { prestamosActivos { id } }')
        expect(data.prestamosActivos).toHaveLength(prestamos.filter(p => !p.devuelto).length)
        expect(data.prestamosActivos.every(p => !p.devuelto && p.usuario.nombre && p.libro.isbn)).toBe(true)
    })

    test('ObtenerPrestamosLibro entrega los préstamos activos de un libro o un error NOT_FOUND', async () => {
        const consulta = 'query ObtenerPrestamosLibro($isbn: ID!) { prestamosActivos(isbn: $isbn) { id } }'
        const { data } = await graphql('ObtenerPrestamosLibro', consulta, { isbn: '978-956-12-0001-2' })
        expect(data.prestamosActivos.map(p => p.usuario.nombre)).toEqual(['Camila Rojas', 'Matías González', 'Florencia Torres'])

        const error = await graphql('ObtenerPrestamosLibro', consulta, { isbn: '000' })
        expect(error.errors[0].extensions.code).toBe('NOT_FOUND')
    })
})
