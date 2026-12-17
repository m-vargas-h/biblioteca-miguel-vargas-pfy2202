import { render } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router'
import { Provider } from 'react-redux'
import { ApolloClient } from '@apollo/client'
import { ApolloProvider } from '@apollo/client/react'
import { crearStore } from '../store'
import { clienteApollo, crearCache } from '../graphql/cliente'

// Cliente Apollo nuevo en cada render: usa el mismo link que la app (endpoint /graphql y tiempo límite)
// pero con caché vacía, así una prueba no recibe los datos que cargó la anterior
const crearClienteApollo = () => new ApolloClient({ link: clienteApollo.link, cache: crearCache() })

// Renderiza un componente con los mismos proveedores que App (Redux, Apollo y router).
// - ruta: URL inicial (como initialEntries de MemoryRouter)
// - patron: si se indica, el componente se monta en esa ruta para que useParams funcione (ej. "/libros/:isbn")
// - estado: estado inicial del store de Redux
// Devuelve también el store para revisar las acciones despachadas.
export function renderizar(ui, { ruta = '/', patron, estado } = {}) {
    const store = crearStore(estado)
    const contenido = patron ? <Routes><Route path={patron} element={ui} /></Routes> : ui

    const resultado = render(
        <Provider store={store}>
            <ApolloProvider client={crearClienteApollo()}>
                <MemoryRouter initialEntries={[ruta]}>{contenido}</MemoryRouter>
            </ApolloProvider>
        </Provider>,
    )
    return { ...resultado, store }
}

// Libro con los campos de la API REST (los indicados reemplazan a los valores por defecto)
export const libroDePrueba = (datos = {}) => ({
    isbn: '978-956-12-0003-6',
    titulo: 'Rayuela',
    autor: 'Julio Cortázar',
    genero: 'novela',
    anio: 1963,
    copiasTotales: 2,
    copiasPrestadas: 1,
    copiasDisponibles: 1,
    ...datos,
})

// Préstamo con libro y usuario (los campos indicados reemplazan a los valores por defecto)
export const prestamoDePrueba = (datos = {}) => ({
    id: 'p001',
    fechaPrestamo: '2026-12-02',
    fechaDevolucion: '2026-12-20',
    devuelto: false,
    libro: { isbn: '978-956-12-0003-6', titulo: 'Rayuela', autor: 'Julio Cortázar' },
    usuario: { id: 'u01', nombre: 'Camila Rojas', correo: 'camila.rojas@correo.cl' },
    ...datos,
})
