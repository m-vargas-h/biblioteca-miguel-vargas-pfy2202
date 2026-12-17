import { screen, within } from '@testing-library/react'
import TablaPrestamos from '../../components/TablaPrestamos'
import { prestamoDePrueba, renderizar } from '../../test-utils/renderizar'

const prestamos = [prestamoDePrueba(), prestamoDePrueba({ id: 'p002', devuelto: true })]

describe('TablaPrestamos', () => {
    test('en el detalle de un usuario muestra el libro de cada préstamo', () => {
        renderizar(<TablaPrestamos prestamos={prestamos} mostrar="libro" etiqueta="Libros solicitados" />)
        const tabla = screen.getByRole('table', { name: 'Libros solicitados' })
        const encabezados = within(tabla).getAllByRole('columnheader').map(th => th.textContent)
        expect(encabezados).toEqual(['Libro', 'Autor', 'ISBN', 'Préstamo', 'Devolución', 'Estado'])
        expect(within(tabla).getAllByRole('link', { name: 'Rayuela' })[0]).toHaveAttribute('href', '/libros/978-956-12-0003-6')
        expect(within(tabla).getByText('Vigente')).toBeInTheDocument()
        expect(within(tabla).getByText('Devuelto')).toBeInTheDocument()
    })

    test('en el detalle de un libro muestra el usuario de cada préstamo', () => {
        renderizar(<TablaPrestamos prestamos={[prestamoDePrueba()]} mostrar="usuario" etiqueta="Usuarios con copias" />)
        const tabla = screen.getByRole('table', { name: 'Usuarios con copias' })
        expect(within(tabla).getAllByRole('columnheader').map(th => th.textContent))
            .toEqual(['Usuario', 'Correo', 'Préstamo', 'Devolución', 'Estado'])
        expect(within(tabla).getByRole('link', { name: 'Camila Rojas' })).toHaveAttribute('href', '/usuarios/u01')
        expect(within(tabla).getByText('camila.rojas@correo.cl')).toBeInTheDocument()
    })
})
