import { http, HttpResponse } from 'msw'
import { server } from '../../mocks/server'
import { crearStore } from '../../store'
import {
    CONSULTA_INICIAL, cargarLibro, cargarLibros, claveGenero, seleccionarLibro, seleccionarLibrosDeGenero,
} from '../../store/librosSlice'

describe('librosSlice', () => {
    test('claveGenero usa "todos" cuando no hay género', () => {
        expect(claveGenero(undefined)).toBe('todos')
        expect(claveGenero('novela')).toBe('novela')
    })

    test('una consulta no pedida entrega el estado inicial', () => {
        const estado = crearStore().getState()
        expect(seleccionarLibrosDeGenero('novela')(estado)).toBe(CONSULTA_INICIAL)
        expect(seleccionarLibro('123')(estado)).toBe(CONSULTA_INICIAL)
    })

    test('cargarLibros guarda cada lista por género', async () => {
        const store = crearStore()
        const promesa = store.dispatch(cargarLibros('fantasia'))
        expect(seleccionarLibrosDeGenero('fantasia')(store.getState()).estado).toBe('cargando')
        await promesa
        await store.dispatch(cargarLibros('todos'))

        const fantasia = seleccionarLibrosDeGenero('fantasia')(store.getState())
        expect(fantasia.estado).toBe('exito')
        expect(fantasia.datos).toHaveLength(8)
        expect(seleccionarLibrosDeGenero('todos')(store.getState()).datos).toHaveLength(36)
    })

    test('no repite una lista que ya está cargada', async () => {
        const store = crearStore()
        await store.dispatch(cargarLibros('misterio'))
        const resultado = await store.dispatch(cargarLibros('misterio'))
        expect(resultado.meta.condition).toBe(true)
    })

    test('cargarLibros con error guarda el error de la API', async () => {
        const store = crearStore()
        await store.dispatch(cargarLibros('terror'))
        expect(seleccionarLibrosDeGenero('terror')(store.getState())).toMatchObject({
            estado: 'error',
            datos: null,
            error: { tipo: 'noEncontrado', message: 'El género "terror" no existe' },
        })
    })

    test('cargarLibro guarda el detalle por ISBN', async () => {
        const store = crearStore()
        await store.dispatch(cargarLibro('978-956-12-0013-5'))
        expect(seleccionarLibro('978-956-12-0013-5')(store.getState())).toMatchObject({
            estado: 'exito',
            datos: { titulo: 'El Hobbit', copiasPrestadas: 2, copiasDisponibles: 2 },
        })
    })

    test('al reintentar un libro con error se mantiene el último estado hasta la respuesta', async () => {
        server.use(http.get('/api/libros/:isbn', () => HttpResponse.error(), { once: true }))
        const store = crearStore()
        await store.dispatch(cargarLibro('978-956-12-0013-5'))
        expect(seleccionarLibro('978-956-12-0013-5')(store.getState())).toMatchObject({ estado: 'error', error: { tipo: 'red' } })

        const promesa = store.dispatch(cargarLibro('978-956-12-0013-5'))
        expect(seleccionarLibro('978-956-12-0013-5')(store.getState())).toMatchObject({ estado: 'cargando', error: null })
        await promesa
        expect(seleccionarLibro('978-956-12-0013-5')(store.getState()).estado).toBe('exito')
    })
})
