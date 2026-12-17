import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../App'
import AppRoutes from '../routes/AppRoutes'
import { renderizar } from '../test-utils/renderizar'

describe('Aplicación', () => {
    test('App monta los proveedores y muestra la página de inicio', async () => {
        render(<App />)
        expect(await screen.findByRole('heading', { name: 'Préstamos y disponibilidad en un solo lugar' })).toBeInTheDocument()
    })

    test('navega del inicio al catálogo y conserva el filtro de Redux al volver de un detalle', async () => {
        renderizar(<AppRoutes />)
        const usuario = userEvent.setup()

        await usuario.click(await screen.findByRole('link', { name: 'Infantil (5 libros)' }))
        expect(await screen.findAllByTestId('tarjeta-libro')).toHaveLength(5)

        // Al detalle de un libro y de vuelta: el género elegido se mantiene
        await usuario.click(screen.getByRole('link', { name: 'Papelucho' }))
        expect(await screen.findByRole('heading', { name: 'Papelucho' })).toBeInTheDocument()
        await usuario.click(screen.getByRole('link', { name: 'Volver a libros' }))
        expect(await screen.findAllByTestId('tarjeta-libro')).toHaveLength(5)
        expect(screen.getByRole('button', { name: 'Infantil' })).toHaveAttribute('aria-pressed', 'true')
    })

    test('navega a Usuarios con el menú y de ahí al detalle de un usuario', async () => {
        renderizar(<AppRoutes />)
        const usuario = userEvent.setup()

        await usuario.click(screen.getByRole('link', { name: 'Usuarios' }))
        expect(await screen.findAllByTestId('tarjeta-usuario')).toHaveLength(10)

        await usuario.click(screen.getByRole('link', { name: 'Diego Fuentes' }))
        expect(await screen.findByTestId('detalle-usuario')).toHaveTextContent('Diego Fuentes')
    })

    test('una ruta inexistente muestra la página 404', async () => {
        renderizar(<AppRoutes />, { ruta: '/no-existe' })
        expect(await screen.findByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()
    })
})
