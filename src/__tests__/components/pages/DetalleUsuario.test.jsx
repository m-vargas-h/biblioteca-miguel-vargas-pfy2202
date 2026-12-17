import { screen, within } from '@testing-library/react'
import { graphql, HttpResponse } from 'msw'
import { server } from '../../../mocks/server'
import DetalleUsuario from '../../../components/pages/DetalleUsuario'
import { renderizar } from '../../../test-utils/renderizar'

const abrir = (id) => renderizar(<DetalleUsuario />, { ruta: `/usuarios/${id}`, patron: '/usuarios/:usuarioId' })

describe('Página DetalleUsuario', () => {
    test('muestra el usuario, el resumen y la tabla con todos sus préstamos', async () => {
        abrir('u03')
        expect(screen.getByText('Cargando usuario...')).toBeInTheDocument()

        expect(await screen.findByRole('heading', { name: 'Valentina Muñoz' })).toBeInTheDocument()
        expect(screen.getByTestId('detalle-usuario')).toHaveTextContent('valentina.munoz@correo.cl')
        expect(screen.getByRole('navigation', { name: 'Ruta de navegación' })).toHaveTextContent('Usuarios / Valentina Muñoz')

        const tabla = screen.getByRole('table', { name: 'Libros solicitados por el usuario' })
        const filas = within(tabla).getAllByRole('row').slice(1)
        expect(filas).toHaveLength(3)
        expect(filas[0]).toHaveTextContent('El principito')
        expect(filas[0]).toHaveTextContent('Vigente')
        expect(filas[2]).toHaveTextContent('Rayuela')
        expect(filas[2]).toHaveTextContent('Devuelto')
        expect(screen.getByText('Devueltos').previousSibling).toHaveTextContent('1')
    })

    test('un usuario sin préstamos lo indica', async () => {
        server.use(graphql.query('ObtenerUsuario', () => HttpResponse.json({
            data: { usuario: { __typename: 'Usuario', id: 'u11', nombre: 'Lector Nuevo', correo: 'nuevo@correo.cl', prestamos: [] } },
        })))
        abrir('u11')
        expect(await screen.findByText('Este usuario no ha pedido libros en préstamo.')).toBeInTheDocument()
        expect(screen.queryByRole('table')).not.toBeInTheDocument()
    })

    test('un usuario inexistente muestra el error con enlace de vuelta', async () => {
        abrir('u99')
        const alerta = await screen.findByRole('alert')
        expect(alerta).toHaveTextContent('El usuario "u99" no existe')
        expect(within(alerta).getByRole('link', { name: 'Volver a usuarios' })).toHaveAttribute('href', '/usuarios')
    })
})
