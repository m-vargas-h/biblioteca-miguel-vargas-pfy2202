import reducer, { seleccionarFiltroGenero, seleccionarGenero } from '../../store/filtrosSlice'

describe('filtrosSlice', () => {
    test('parte con todos los géneros', () => {
        expect(reducer(undefined, { type: '@@INIT' })).toEqual({ genero: 'todos' })
    })

    test('seleccionarGenero cambia el género del filtro', () => {
        const estado = reducer(undefined, seleccionarGenero('misterio'))
        expect(estado.genero).toBe('misterio')
        expect(seleccionarFiltroGenero({ filtros: estado })).toBe('misterio')
    })
})
