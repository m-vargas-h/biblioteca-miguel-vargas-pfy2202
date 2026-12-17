import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { graphql, http, HttpResponse } from 'msw'
import { server } from '../../../mocks/server'
import DetalleLibro from '../../../components/pages/DetalleLibro'
import { renderizar } from '../../../test-utils/renderizar'

const abrir = (isbn) => renderizar(<DetalleLibro />, { ruta: `/libros/${isbn}`, patron: '/libros/:isbn' })

describe('Página DetalleLibro', () => {
    test('muestra los datos del libro (REST) y los usuarios con copias prestadas (GraphQL)', async () => {
        abrir('978-956-12-0001-2')
        expect(screen.getByText('Cargando libro...')).toBeInTheDocument()

        expect(await screen.findByRole('heading', { name: 'Cien años de soledad' })).toBeInTheDocument()
        const detalle = screen.getByTestId('detalle-libro')
        expect(detalle).toHaveTextContent('Gabriel García Márquez · 1967')
        expect(detalle).toHaveTextContent('978-956-12-0001-2')
        expect(detalle).toHaveTextContent('1 de 4 disponibles')
        expect(within(detalle).getByText('Novela')).toBeInTheDocument()
        expect(screen.getByRole('navigation', { name: 'Ruta de navegación' })).toHaveTextContent('Libros / Cien años de soledad')

        const tabla = await screen.findByRole('table', { name: 'Usuarios con copias prestadas' })
        const filas = within(tabla).getAllByRole('row').slice(1)
        expect(filas.map(fila => within(fila).getAllByRole('cell')[0].textContent))
            .toEqual(['Camila Rojas', 'Matías González', 'Florencia Torres'])
        // Camila debía devolverlo el 16 de diciembre (hoy es 17 en las pruebas)
        expect(filas[0]).toHaveTextContent('Atrasado')
        expect(filas[1]).toHaveTextContent('Vigente')
    })

    test('un libro sin préstamos indica que todas sus copias están disponibles', async () => {
        abrir('978-956-12-0002-9')
        expect(await screen.findByText('Todas las copias de este libro están disponibles.')).toBeInTheDocument()
    })

    test('un ISBN inexistente muestra el error sin "Reintentar" y con un enlace de vuelta', async () => {
        abrir('000')
        const alerta = await screen.findByRole('alert')
        expect(alerta).toHaveTextContent('No encontramos lo que buscas')
        expect(alerta).toHaveTextContent('El libro con ISBN "000" no existe')
        expect(within(alerta).queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument()
        expect(within(alerta).getByRole('link', { name: 'Volver a libros' })).toHaveAttribute('href', '/libros')
    })

    test('si falla la API REST se puede reintentar; un libro sin año muestra solo el autor', async () => {
        server.use(
            http.get('/api/libros/:isbn', () => HttpResponse.json({}, { status: 500 }), { once: true }),
            http.get('/api/libros/:isbn', () => HttpResponse.json({
                isbn: '978-956-12-0099-0', titulo: 'Libro sin año', autor: 'Autor Anónimo', genero: 'novela',
                copiasTotales: 1, copiasPrestadas: 0, copiasDisponibles: 1,
            }), { once: true }),
            graphql.query('ObtenerPrestamosLibro', () => HttpResponse.json({ data: { prestamosActivos: [] } }), { once: true }),
        )
        abrir('978-956-12-0099-0')

        const alerta = await screen.findByRole('alert')
        expect(alerta).toHaveTextContent('El servidor tuvo un problema')
        await userEvent.click(within(alerta).getByRole('button', { name: 'Reintentar' }))

        expect(await screen.findByRole('heading', { name: 'Libro sin año' })).toBeInTheDocument()
        expect(screen.getByText('Autor Anónimo')).toBeInTheDocument()
    })

    test('si los géneros no cargan muestra el id del género', async () => {
        server.use(http.get('/api/generos', () => HttpResponse.error()))
        abrir('978-956-12-0021-0')
        expect(await screen.findByTestId('detalle-libro')).toHaveTextContent('ciencia-ficcion')
    })

    test('si falla la consulta GraphQL de préstamos se muestra su error y se puede reintentar', async () => {
        server.use(graphql.query('ObtenerPrestamosLibro', () => HttpResponse.error(), { once: true }))
        abrir('978-956-12-0001-2')

        const alerta = await screen.findByRole('alert')
        expect(alerta).toHaveTextContent('Sin conexión con el servidor')
        expect(screen.getByTestId('detalle-libro')).toBeInTheDocument()

        await userEvent.click(within(alerta).getByRole('button', { name: 'Reintentar' }))
        expect(await screen.findByRole('table', { name: 'Usuarios con copias prestadas' })).toBeInTheDocument()
    })
})
