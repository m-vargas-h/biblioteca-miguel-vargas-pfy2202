import { render, screen } from '@testing-library/react'
import EstadoCopias from '../../components/EstadoCopias'
import { libroDePrueba } from '../../test-utils/renderizar'

describe('EstadoCopias', () => {
    test('muestra las copias disponibles del total y las prestadas', () => {
        render(<EstadoCopias libro={libroDePrueba({ copiasTotales: 4, copiasPrestadas: 3, copiasDisponibles: 1 })} />)
        expect(screen.getByText('1 de 4 disponibles')).toBeInTheDocument()
        expect(screen.getByText('3 prestadas')).toBeInTheDocument()
    })

    test('avisa cuando no quedan copias y usa singular con una prestada', () => {
        render(<EstadoCopias libro={libroDePrueba({ copiasTotales: 1, copiasPrestadas: 1, copiasDisponibles: 0 })} />)
        expect(screen.getByText('Sin copias disponibles')).toHaveClass('bg-red-100')
        expect(screen.getByText('1 prestada')).toBeInTheDocument()
    })
})
