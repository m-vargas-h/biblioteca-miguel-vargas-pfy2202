import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { graphql, HttpResponse } from 'msw'
import { server } from '../../../mocks/server'
import Usuarios from '../../../components/pages/Usuarios'
import { renderizar } from '../../../test-utils/renderizar'

describe('Página Usuarios', () => {
    test('muestra cada usuario con los libros que pidió y sus fechas (GraphQL)', async () => {
        renderizar(<Usuarios />)
        expect(screen.getByRole('status', { name: 'Cargando usuarios...' })).toBeInTheDocument()

        const tarjetas = await screen.findAllByTestId('tarjeta-usuario')
        expect(tarjetas).toHaveLength(10)

        const camila = tarjetas[0]
        expect(within(camila).getByRole('link', { name: 'Camila Rojas' })).toHaveAttribute('href', '/usuarios/u01')
        expect(camila).toHaveTextContent('camila.rojas@correo.cl')
        expect(within(camila).getByRole('link', { name: 'El Hobbit' })).toHaveAttribute('href', '/libros/978-956-12-0013-5')
        expect(camila).toHaveTextContent('J. R. R. Tolkien · ISBN 978-956-12-0013-5')
        expect(camila).toHaveTextContent('Préstamo: 5 dic 2026 · Devolución: 19 dic 2026')
        expect(within(camila).getByText('En préstamo').previousSibling).toHaveTextContent('2')
        expect(within(camila).getByText('Devuelto')).toBeInTheDocument()
        expect(within(camila).getByRole('link', { name: 'Ver detalle' })).toHaveAttribute('href', '/usuarios/u01')
    })

    test('si la consulta falla muestra el error y permite reintentar', async () => {
        server.use(graphql.query('ObtenerUsuarios', () => HttpResponse.json({}, { status: 503 }), { once: true }))
        renderizar(<Usuarios />)

        const alerta = await screen.findByRole('alert')
        expect(alerta).toHaveTextContent('El servidor tuvo un problema')
        expect(within(alerta).getByRole('link', { name: 'Volver al inicio' })).toBeInTheDocument()

        await userEvent.click(within(alerta).getByRole('button', { name: 'Reintentar' }))
        expect(await screen.findAllByTestId('tarjeta-usuario')).toHaveLength(10)
    })

    test('una respuesta con otra estructura se informa como formato inválido', async () => {
        server.use(graphql.query('ObtenerUsuarios', () => HttpResponse.json({ data: { usuarios: [{ id: 'u01' }] } })))
        renderizar(<Usuarios />)
        expect(await screen.findByRole('alert')).toHaveTextContent('Respuesta con formato inválido')
    })
})
