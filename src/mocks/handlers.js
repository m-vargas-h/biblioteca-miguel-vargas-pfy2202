import { http, graphql, HttpResponse, delay } from 'msw'
import { generos } from './datos/generos'
import { libros } from './datos/libros'
import { usuarios } from './datos/usuarios'
import { prestamos } from './datos/prestamos'
import { MAX_LIBROS_POR_GENERO } from '../constants/biblioteca'

// En las pruebas (Jest define NODE_ENV = 'test') se responde sin retraso para que corran rápido
const EN_PRUEBAS = globalThis.process?.env?.NODE_ENV === 'test'

// Retraso simulado del servidor (ms) para poder ver los indicadores de carga
const RETRASO = EN_PRUEBAS ? 0 : 600

const noEncontrado = (mensaje) => HttpResponse.json({ mensaje }, { status: 404 })

// Préstamos que aún no se devuelven: cada uno ocupa una copia del libro
const prestamosActivos = (isbn) => prestamos.filter(p => p.isbn === isbn && !p.devuelto)

// Libro con sus copias prestadas y disponibles calculadas a partir de los préstamos activos
function conCopias({ copias, ...libro }) {
    const copiasPrestadas = prestamosActivos(libro.isbn).length
    return { ...libro, copiasTotales: copias, copiasPrestadas, copiasDisponibles: copias - copiasPrestadas }
}

// Libros de un género, como máximo MAX_LIBROS_POR_GENERO
const librosDeGenero = (generoId) =>
    libros.filter(l => l.genero === generoId).slice(0, MAX_LIBROS_POR_GENERO).map(conCopias)

// API REST: géneros y libros (título, autor, ISBN y copias)
const handlersRest = [
    // GET /api/generos -> géneros con la cantidad de libros de cada uno
    http.get('/api/generos', async () => {
        await delay(RETRASO)
        return HttpResponse.json(generos.map(genero => ({
            ...genero,
            totalLibros: libros.filter(l => l.genero === genero.id).length,
        })))
    }),

    // GET /api/libros?genero=id -> hasta 10 libros del género (sin "genero": hasta 10 de cada género)
    http.get('/api/libros', async ({ request }) => {
        await delay(RETRASO)
        const generoId = new URL(request.url).searchParams.get('genero')
        if (!generoId) return HttpResponse.json(generos.flatMap(g => librosDeGenero(g.id)))
        if (!generos.some(g => g.id === generoId)) return noEncontrado(`El género "${generoId}" no existe`)
        return HttpResponse.json(librosDeGenero(generoId))
    }),

    // GET /api/libros/:isbn -> un libro
    http.get('/api/libros/:isbn', async ({ params }) => {
        await delay(RETRASO)
        const libro = libros.find(l => l.isbn === params.isbn)
        if (!libro) return noEncontrado(`El libro con ISBN "${params.isbn}" no existe`)
        return HttpResponse.json(conCopias(libro))
    }),
]

// Objetos GraphQL con __typename para la caché de Apollo
const libroGraphql = ({ isbn, titulo, autor }) => ({ __typename: 'Libro', isbn, titulo, autor })

const usuarioGraphql = ({ id, nombre, correo }) => ({ __typename: 'Usuario', id, nombre, correo })

const prestamoGraphql = ({ id, fechaPrestamo, fechaDevolucion, devuelto }) =>
    ({ __typename: 'Prestamo', id, fechaPrestamo, fechaDevolucion, devuelto })

// Usuario con sus préstamos, del más reciente al más antiguo
const usuarioConPrestamos = (usuario) => ({
    ...usuarioGraphql(usuario),
    prestamos: prestamos
        .filter(p => p.usuarioId === usuario.id)
        .sort((a, b) => b.fechaPrestamo.localeCompare(a.fechaPrestamo))
        .map(p => ({ ...prestamoGraphql(p), libro: libroGraphql(libros.find(l => l.isbn === p.isbn)) })),
})

// Error GraphQL: se responde con estado 200 y el arreglo "errors", como lo hace un servidor GraphQL real
const errorNoEncontrado = (mensaje) => HttpResponse.json({
    errors: [{ message: mensaje, extensions: { code: 'NOT_FOUND' } }],
})

// API GraphQL: usuarios y préstamos
const handlersGraphql = [
    // Consulta: ObtenerUsuarios { usuarios { id nombre correo prestamos { ... libro { ... } } } }
    graphql.query('ObtenerUsuarios', async () => {
        await delay(RETRASO)
        return HttpResponse.json({ data: { usuarios: usuarios.map(usuarioConPrestamos) } })
    }),

    // Consulta: ObtenerUsuario($id: ID!) { usuario(id: $id) { ... } }
    graphql.query('ObtenerUsuario', async ({ variables }) => {
        await delay(RETRASO)
        const usuario = usuarios.find(u => u.id === variables.id)
        if (!usuario) return errorNoEncontrado(`El usuario "${variables.id}" no existe`)
        return HttpResponse.json({ data: { usuario: usuarioConPrestamos(usuario) } })
    }),

    // Consulta: ObtenerPrestamosActivos { prestamosActivos { ... libro { isbn } usuario { ... } } }
    // Préstamos sin devolver de todos los libros: el catálogo los usa para mostrar quién tiene cada copia
    graphql.query('ObtenerPrestamosActivos', async () => {
        await delay(RETRASO)
        const activos = prestamos.filter(p => !p.devuelto).map(p => ({
            ...prestamoGraphql(p),
            libro: { __typename: 'Libro', isbn: p.isbn },
            usuario: usuarioGraphql(usuarios.find(u => u.id === p.usuarioId)),
        }))
        return HttpResponse.json({ data: { prestamosActivos: activos } })
    }),

    // Consulta: ObtenerPrestamosLibro($isbn: ID!) { prestamosActivos(isbn: $isbn) { ... usuario { ... } } }
    graphql.query('ObtenerPrestamosLibro', async ({ variables }) => {
        await delay(RETRASO)
        if (!libros.some(l => l.isbn === variables.isbn)) {
            return errorNoEncontrado(`El libro con ISBN "${variables.isbn}" no existe`)
        }
        const activos = prestamosActivos(variables.isbn).map(p => ({
            ...prestamoGraphql(p),
            usuario: usuarioGraphql(usuarios.find(u => u.id === p.usuarioId)),
        }))
        return HttpResponse.json({ data: { prestamosActivos: activos } })
    }),
]

export const handlers = [...handlersRest, ...handlersGraphql]
