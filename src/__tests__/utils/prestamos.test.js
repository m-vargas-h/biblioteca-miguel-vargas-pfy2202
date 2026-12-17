import { agruparPorIsbn, estadoPrestamo, fechaHoy, resumenPrestamos } from '../../utils/prestamos'

describe('utilidades de préstamos', () => {
    test('fechaHoy entrega la fecha local en formato AAAA-MM-DD', () => {
        expect(fechaHoy(new Date(2026, 0, 5))).toBe('2026-01-05')
        // Sin argumento usa la fecha actual (fijada en setupTests)
        expect(fechaHoy()).toBe('2026-12-17')
    })

    test('estadoPrestamo distingue devuelto, atrasado y vigente', () => {
        const hoy = '2026-12-17'
        expect(estadoPrestamo({ devuelto: true, fechaDevolucion: '2026-11-01' }, hoy)).toBe('devuelto')
        expect(estadoPrestamo({ devuelto: false, fechaDevolucion: '2026-12-16' }, hoy)).toBe('atrasado')
        // El día de la devolución todavía está en plazo
        expect(estadoPrestamo({ devuelto: false, fechaDevolucion: '2026-12-17' }, hoy)).toBe('vigente')
        expect(estadoPrestamo({ devuelto: false, fechaDevolucion: '2026-12-30' })).toBe('vigente')
    })

    test('resumenPrestamos cuenta los préstamos de cada estado', () => {
        const prestamos = [
            { devuelto: true, fechaDevolucion: '2026-11-01' },
            { devuelto: false, fechaDevolucion: '2026-12-01' },
            { devuelto: false, fechaDevolucion: '2026-12-02' },
            { devuelto: false, fechaDevolucion: '2026-12-30' },
        ]
        expect(resumenPrestamos(prestamos)).toEqual({ vigente: 1, atrasado: 2, devuelto: 1 })
        expect(resumenPrestamos([])).toEqual({ vigente: 0, atrasado: 0, devuelto: 0 })
    })

    test('agruparPorIsbn reúne los préstamos de cada libro', () => {
        const a = { id: 'p1', libro: { isbn: 'A' } }
        const b = { id: 'p2', libro: { isbn: 'B' } }
        const c = { id: 'p3', libro: { isbn: 'A' } }
        expect(agruparPorIsbn([a, b, c])).toEqual({ A: [a, c], B: [b] })
        expect(agruparPorIsbn([])).toEqual({})
    })
})
