import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { server } from '../../../mocks/server'
import Home from '../../../components/pages/Home'
import { renderizar } from '../../../test-utils/renderizar'

describe('Página Home', () => {
    test('muestra los géneros de la API REST con la cantidad de libros', async () => {
        renderizar(<Home />)
        expect(screen.getByRole('status', { name: 'Cargando géneros' })).toBeInTheDocument()

        const lista = await screen.findByRole('list')
        expect(within(lista).getAllByRole('link').map(a => a.textContent)).toEqual([
            'Novela (12 libros)', 'Fantasía (8 libros)', 'Ciencia ficción (7 libros)', 'Misterio (6 libros)', 'Infantil (5 libros)',
        ])
    })

    test('al elegir un género lo guarda en el filtro de Redux y lleva al catálogo', async () => {
        const { store } = renderizar(<Home />, { estado: { filtros: { genero: 'novela' } } })
        const enlace = await screen.findByRole('link', { name: 'Misterio (6 libros)' })
        expect(enlace).toHaveAttribute('href', '/libros')

        await userEvent.click(enlace)
        expect(store.getState().filtros.genero).toBe('misterio')
    })

    test('"Ver libros" limpia el filtro para mostrar todos los géneros', async () => {
        const { store } = renderizar(<Home />, { estado: { filtros: { genero: 'novela' } } })
        await userEvent.click(screen.getByRole('link', { name: 'Ver libros' }))
        expect(store.getState().filtros.genero).toBe('todos')
        expect(screen.getByRole('link', { name: 'Ver usuarios' })).toHaveAttribute('href', '/usuarios')
    })

    test('si la API falla muestra el error y permite reintentar', async () => {
        server.use(http.get('/api/generos', () => HttpResponse.json({}, { status: 500 }), { once: true }))
        renderizar(<Home />)

        const alerta = await screen.findByRole('alert')
        expect(alerta).toHaveTextContent('El servidor tuvo un problema')

        await userEvent.click(within(alerta).getByRole('button', { name: 'Reintentar' }))
        expect(await screen.findByRole('link', { name: 'Novela (12 libros)' })).toBeInTheDocument()
        expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    })
})
