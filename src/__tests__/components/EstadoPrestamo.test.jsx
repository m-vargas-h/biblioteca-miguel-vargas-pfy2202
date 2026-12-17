import { render, screen } from '@testing-library/react'
import EstadoPrestamo from '../../components/EstadoPrestamo'

// La fecha de hoy está fijada en el 17 de diciembre de 2026 (setupTests.js)
describe('EstadoPrestamo', () => {
    test.each([
        [{ devuelto: false, fechaDevolucion: '2026-12-20' }, 'Vigente'],
        [{ devuelto: false, fechaDevolucion: '2026-12-10' }, 'Atrasado'],
        [{ devuelto: true, fechaDevolucion: '2026-12-10' }, 'Devuelto'],
    ])('%o se muestra como %s', (prestamo, texto) => {
        render(<EstadoPrestamo prestamo={prestamo} />)
        expect(screen.getByText(texto)).toBeInTheDocument()
    })
})
