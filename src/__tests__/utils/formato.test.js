import { formatearFecha, pluralizar } from '../../utils/formato'

describe('formato', () => {
    test('pluralizar usa singular solo con 1', () => {
        expect(pluralizar(1, 'libro', 'libros')).toBe('1 libro')
        expect(pluralizar(0, 'libro', 'libros')).toBe('0 libros')
        expect(pluralizar(3, 'libro', 'libros')).toBe('3 libros')
    })

    test('formatearFecha muestra la fecha en formato de Chile sin correrse de día', () => {
        const texto = formatearFecha('2026-12-01')
        expect(texto).toMatch(/^1 dic/)
        expect(texto).toContain('2026')
    })
})
