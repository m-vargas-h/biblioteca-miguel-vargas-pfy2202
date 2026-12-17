import { crearStore, store } from '../../store'

describe('store de Redux', () => {
    test('combina los slices de géneros, libros y filtros', () => {
        expect(Object.keys(store.getState())).toEqual(['generos', 'libros', 'filtros'])
    })

    test('crearStore acepta un estado inicial', () => {
        const otro = crearStore({ filtros: { genero: 'infantil' } })
        expect(otro.getState().filtros.genero).toBe('infantil')
        expect(otro.getState().libros).toEqual({ porGenero: {}, detalle: {} })
    })
})
