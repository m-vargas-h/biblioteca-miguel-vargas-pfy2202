import { screen } from '@testing-library/react'
import TarjetaLibro from '../../components/TarjetaLibro'
import { libroDePrueba, prestamoDePrueba, renderizar } from '../../test-utils/renderizar'

describe('TarjetaLibro', () => {
    test('muestra título, autor, año, ISBN, copias y usuarios con el libro', () => {
        renderizar(<TarjetaLibro libro={libroDePrueba()} prestamos={[prestamoDePrueba()]} cargandoPrestamos={false} />)
        expect(screen.getByRole('link', { name: 'Rayuela' })).toHaveAttribute('href', '/libros/978-956-12-0003-6')
        expect(screen.getByText('Julio Cortázar · 1963')).toBeInTheDocument()
        expect(screen.getByText('ISBN 978-956-12-0003-6')).toBeInTheDocument()
        expect(screen.getByText('1 de 2 disponibles')).toBeInTheDocument()
        expect(screen.getByText('Camila Rojas')).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Ver detalle' })).toHaveAttribute('href', '/libros/978-956-12-0003-6')
    })

    test('sin año muestra solo el autor', () => {
        renderizar(<TarjetaLibro libro={libroDePrueba({ anio: undefined })} prestamos={[]} />)
        expect(screen.getByText('Julio Cortázar')).toBeInTheDocument()
    })
})
