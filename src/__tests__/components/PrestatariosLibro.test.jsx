import { screen } from '@testing-library/react'
import PrestatariosLibro from '../../components/PrestatariosLibro'
import { prestamoDePrueba, renderizar } from '../../test-utils/renderizar'

describe('PrestatariosLibro', () => {
    test('mientras carga muestra un aviso', () => {
        renderizar(<PrestatariosLibro prestamos={null} cargando />)
        expect(screen.getByText('Consultando préstamos...')).toBeInTheDocument()
    })

    test('sin datos (consulta fallida) no muestra nada', () => {
        const { container } = renderizar(<PrestatariosLibro prestamos={null} cargando={false} />)
        expect(container).toBeEmptyDOMElement()
    })

    test('sin préstamos lo indica', () => {
        renderizar(<PrestatariosLibro prestamos={[]} />)
        expect(screen.getByText('Sin préstamos activos.')).toBeInTheDocument()
    })

    test('lista los usuarios con enlace, fecha de devolución y estado', () => {
        renderizar(<PrestatariosLibro prestamos={[prestamoDePrueba({ fechaDevolucion: '2026-12-10' })]} />)
        expect(screen.getByRole('link', { name: 'Camila Rojas' })).toHaveAttribute('href', '/usuarios/u01')
        expect(screen.getByText(/hasta el 10 dic/)).toBeInTheDocument()
        expect(screen.getByText('Atrasado')).toBeInTheDocument()
    })
})
