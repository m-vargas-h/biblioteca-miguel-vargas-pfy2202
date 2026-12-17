import {
    esGenero, esLibro, esListaDe, esPrestamo, esPrestamoActivo, esPrestamoConLibro, esPrestamoConUsuario, esUsuario,
} from '../../utils/validaciones'
import { libroDePrueba, prestamoDePrueba } from '../../test-utils/renderizar'

describe('validaciones de las respuestas', () => {
    test('esListaDe exige un arreglo con todos sus elementos válidos', () => {
        const sonTextos = esListaDe(t => typeof t === 'string')
        expect(sonTextos(['a', 'b'])).toBe(true)
        expect(sonTextos([])).toBe(true)
        expect(sonTextos(['a', 1])).toBe(false)
        expect(sonTextos('a')).toBe(false)
    })

    test('esGenero', () => {
        expect(esGenero({ id: 'novela', nombre: 'Novela', totalLibros: 12 })).toBe(true)
        expect(esGenero({ id: 'novela', nombre: '', totalLibros: 12 })).toBe(false)
        expect(esGenero({ id: 'novela', nombre: 'Novela', totalLibros: -1 })).toBe(false)
        expect(esGenero(null)).toBe(false)
    })

    test('esLibro', () => {
        expect(esLibro(libroDePrueba())).toBe(true)
        expect(esLibro(libroDePrueba({ isbn: '' }))).toBe(false)
        expect(esLibro(libroDePrueba({ copiasDisponibles: 1.5 }))).toBe(false)
        expect(esLibro(libroDePrueba({ autor: undefined }))).toBe(false)
        expect(esLibro(undefined)).toBe(false)
    })

    test('esPrestamo y sus variantes con libro o usuario', () => {
        const prestamo = prestamoDePrueba()
        expect(esPrestamo(prestamo)).toBe(true)
        expect(esPrestamo({ ...prestamo, devuelto: 'no' })).toBe(false)
        expect(esPrestamo(null)).toBe(false)

        expect(esPrestamoConLibro(prestamo)).toBe(true)
        expect(esPrestamoConLibro({ ...prestamo, libro: { isbn: 'x' } })).toBe(false)
        expect(esPrestamoConLibro({ ...prestamo, libro: null })).toBe(false)

        expect(esPrestamoConUsuario(prestamo)).toBe(true)
        expect(esPrestamoConUsuario({ ...prestamo, usuario: { id: 'u01' } })).toBe(false)

        expect(esPrestamoActivo(prestamo)).toBe(true)
        expect(esPrestamoActivo({ ...prestamo, libro: undefined })).toBe(false)
    })

    test('esUsuario exige sus préstamos con el libro', () => {
        const usuario = { id: 'u01', nombre: 'Camila Rojas', prestamos: [prestamoDePrueba()] }
        expect(esUsuario(usuario)).toBe(true)
        expect(esUsuario({ ...usuario, prestamos: [] })).toBe(true)
        expect(esUsuario({ ...usuario, prestamos: null })).toBe(false)
        expect(esUsuario({ ...usuario, prestamos: [{ ...prestamoDePrueba(), libro: undefined }] })).toBe(false)
    })
})
