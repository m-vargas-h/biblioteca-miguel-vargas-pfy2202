import { http, HttpResponse } from 'msw'
import { server } from '../../mocks/server'
import { crearStore } from '../../store'
import { cargarGeneros, seleccionarGeneros } from '../../store/generosSlice'

describe('generosSlice', () => {
    test('cargarGeneros pasa por "cargando" y guarda los géneros de la API', async () => {
        const store = crearStore()
        expect(seleccionarGeneros(store.getState())).toEqual({ datos: null, estado: 'inicial', error: null })

        const promesa = store.dispatch(cargarGeneros())
        expect(seleccionarGeneros(store.getState()).estado).toBe('cargando')
        await promesa

        const { datos, estado, error } = seleccionarGeneros(store.getState())
        expect(estado).toBe('exito')
        expect(error).toBeNull()
        expect(datos).toHaveLength(5)
    })

    test('no vuelve a pedir los géneros si ya están cargados', async () => {
        const store = crearStore()
        await store.dispatch(cargarGeneros())
        const resultado = await store.dispatch(cargarGeneros())
        // "condition" devuelve false: el thunk ni siquiera se ejecuta
        expect(resultado.meta.condition).toBe(true)
    })

    test('un error queda guardado como objeto serializable y se puede reintentar', async () => {
        server.use(http.get('/api/generos', () => HttpResponse.json({}, { status: 500 }), { once: true }))
        const store = crearStore()

        await store.dispatch(cargarGeneros())
        const conError = seleccionarGeneros(store.getState())
        expect(conError.estado).toBe('error')
        expect(conError.error).toMatchObject({ tipo: 'servidor', titulo: 'El servidor tuvo un problema', reintentable: true })

        // Tras un error el thunk sí vuelve a pedir
        await store.dispatch(cargarGeneros())
        expect(seleccionarGeneros(store.getState())).toMatchObject({ estado: 'exito', error: null })
    })
})
