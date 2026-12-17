import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { graphql, http, HttpResponse } from 'msw'
import { server } from '../../../mocks/server'
import Libros from '../../../components/pages/Libros'
import { renderizar } from '../../../test-utils/renderizar'

const secciones = () => screen.findAllByTestId('seccion-genero')
const tarjetaDe = (titulo) => screen.getByRole('link', { name: titulo }).closest('article')

describe('Página Libros', () => {
    test('sin filtro muestra todos los géneros con un máximo de 10 libros cada uno', async () => {
        renderizar(<Libros />)
        expect(screen.getByRole('status', { name: 'Cargando libros...' })).toBeInTheDocument()

        expect(await secciones()).toHaveLength(5)
        const novela = screen.getByRole('region', { name: /Novela/ })
        expect(novela).toHaveTextContent('(10 de 12)')
        expect(novela).toHaveTextContent('Se muestran los primeros 10 libros del género.')
        expect(within(novela).getAllByTestId('tarjeta-libro')).toHaveLength(10)
        expect(screen.getAllByTestId('tarjeta-libro')).toHaveLength(36)
        expect(screen.getByRole('region', { name: /Infantil/ })).not.toHaveTextContent('Se muestran los primeros')
    })

    test('cada libro muestra sus copias y los usuarios que tienen las copias prestadas (GraphQL)', async () => {
        renderizar(<Libros />)
        await secciones()

        const cien = tarjetaDe('Cien años de soledad')
        expect(cien).toHaveTextContent('1 de 4 disponibles')
        expect(cien).toHaveTextContent('3 prestadas')
        expect(await within(cien).findByRole('link', { name: 'Camila Rojas' })).toHaveAttribute('href', '/usuarios/u01')
        expect(within(cien).getByRole('link', { name: 'Florencia Torres' })).toBeInTheDocument()

        expect(tarjetaDe('Rayuela')).toHaveTextContent('Sin copias disponibles')
        expect(tarjetaDe('Ficciones')).toHaveTextContent('Sin préstamos activos.')
    })

    test('el filtro por género usa Redux y pide a la API solo ese género', async () => {
        const { store } = renderizar(<Libros />)
        await secciones()

        await userEvent.click(screen.getByRole('button', { name: 'Fantasía' }))
        expect(store.getState().filtros.genero).toBe('fantasia')
        expect(screen.getByRole('button', { name: 'Fantasía' })).toHaveAttribute('aria-pressed', 'true')
        expect(await secciones()).toHaveLength(1)
        expect(screen.getAllByTestId('tarjeta-libro')).toHaveLength(8)
        expect(store.getState().libros.porGenero.fantasia.estado).toBe('exito')

        await userEvent.click(screen.getByRole('button', { name: 'Todos' }))
        expect(await secciones()).toHaveLength(5)
    })

    test('"Ver solo" aplica el filtro de un género', async () => {
        renderizar(<Libros />)
        await secciones()
        await userEvent.click(screen.getByRole('button', { name: 'Ver solo Infantil' }))
        expect(await secciones()).toHaveLength(1)
        expect(screen.getAllByTestId('tarjeta-libro')).toHaveLength(5)
        expect(screen.queryByRole('button', { name: /^Ver solo/ })).not.toBeInTheDocument()
    })

    test('parte con el género guardado en Redux', async () => {
        renderizar(<Libros />, { estado: { filtros: { genero: 'misterio' } } })
        expect(await secciones()).toHaveLength(1)
        expect(screen.getAllByTestId('tarjeta-libro')).toHaveLength(6)
    })

    test('si falla la API REST de libros muestra el error y permite reintentar', async () => {
        server.use(http.get('/api/libros', () => HttpResponse.error(), { once: true }))
        renderizar(<Libros />)

        const alerta = await screen.findByRole('alert')
        expect(alerta).toHaveTextContent('Sin conexión con el servidor')
        expect(within(alerta).getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/')

        await userEvent.click(within(alerta).getByRole('button', { name: 'Reintentar' }))
        expect(await secciones()).toHaveLength(5)
    })

    test('si falla la API de géneros también se puede reintentar', async () => {
        server.use(http.get('/api/generos', () => HttpResponse.json({}, { status: 500 }), { once: true }))
        renderizar(<Libros />)

        const alerta = await screen.findByRole('alert')
        expect(alerta).toHaveTextContent('El servidor tuvo un problema')
        await userEvent.click(within(alerta).getByRole('button', { name: 'Reintentar' }))
        expect(await secciones()).toHaveLength(5)
    })

    test('si falla la consulta GraphQL de préstamos los libros igual se muestran con un aviso', async () => {
        server.use(graphql.query('ObtenerPrestamosActivos', () => HttpResponse.json({}, { status: 500 }), { once: true }))
        renderizar(<Libros />)

        expect(await secciones()).toHaveLength(5)
        const aviso = await screen.findByRole('alert')
        expect(aviso).toHaveTextContent('No se pudo obtener qué usuarios tienen las copias prestadas.')
        expect(within(tarjetaDe('Cien años de soledad')).queryByText('Prestado a:')).not.toBeInTheDocument()

        await userEvent.click(within(aviso).getByRole('button', { name: 'Reintentar' }))
        expect(await within(tarjetaDe('Cien años de soledad')).findByText('Prestado a:')).toBeInTheDocument()
        expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    })

    test('un error de préstamos que no se puede reintentar no ofrece el botón', async () => {
        server.use(graphql.query('ObtenerPrestamosActivos', () => HttpResponse.json({
            errors: [{ message: 'No existe', extensions: { code: 'NOT_FOUND' } }],
        })))
        renderizar(<Libros />)
        const aviso = await screen.findByRole('alert')
        expect(aviso).toHaveTextContent('No encontramos lo que buscas')
        expect(within(aviso).queryByRole('button')).not.toBeInTheDocument()
    })
})
