import { render, screen } from '@testing-library/react'
import ResumenPrestamos from '../../components/ResumenPrestamos'

describe('ResumenPrestamos', () => {
    test('cuenta los préstamos en curso (vigentes y atrasados), los atrasados y los devueltos', () => {
        render(<ResumenPrestamos prestamos={[
            { devuelto: false, fechaDevolucion: '2026-12-20' },
            { devuelto: false, fechaDevolucion: '2026-12-01' },
            { devuelto: true, fechaDevolucion: '2026-11-01' },
        ]} />)
        expect(screen.getByText('En préstamo').previousSibling).toHaveTextContent('2')
        expect(screen.getByText('Atrasados').previousSibling).toHaveTextContent('1')
        expect(screen.getByText('Atrasados').previousSibling).toHaveClass('text-red-700')
        expect(screen.getByText('Devueltos').previousSibling).toHaveTextContent('1')
    })

    test('sin atrasados el número no se destaca', () => {
        render(<ResumenPrestamos prestamos={[]} />)
        expect(screen.getByText('Atrasados').previousSibling).toHaveClass('text-gray-800')
    })
})
