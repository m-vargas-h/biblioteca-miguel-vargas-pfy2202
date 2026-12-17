import { screen } from '@testing-library/react'
import { Route, Routes } from 'react-router'
import Layout from '../../components/Layout'
import { renderizar } from '../../test-utils/renderizar'

describe('Layout', () => {
    test('muestra el encabezado, el menú con la página activa, el contenido y el pie', () => {
        renderizar(
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route path="libros" element={<p>Contenido de libros</p>} />
                </Route>
            </Routes>,
            { ruta: '/libros' },
        )

        expect(screen.getByRole('link', { name: 'Lecturas para Todos' })).toHaveAttribute('href', '/')
        const menu = screen.getByRole('navigation', { name: 'Menú principal' })
        expect(menu).toHaveTextContent('InicioLibrosUsuarios')
        expect(screen.getByRole('link', { name: 'Libros' })).toHaveAttribute('aria-current', 'page')
        expect(screen.getByRole('link', { name: 'Inicio' })).not.toHaveAttribute('aria-current')
        expect(screen.getByText('Contenido de libros')).toBeInTheDocument()
        expect(screen.getByRole('contentinfo')).toHaveTextContent('APIs REST y GraphQL mock')
    })
})
