import { ApolloClient, HttpLink, InMemoryCache } from '@apollo/client'
import { TIEMPO_ESPERA, URL_GRAPHQL } from '../constants/api'

// Igual que en el cliente REST: si la respuesta no llega en TIEMPO_ESPERA ms la petición se cancela
export const fetchConTiempoLimite = (uri, opciones = {}) => {
    const limite = AbortSignal.timeout(TIEMPO_ESPERA)
    const signal = opciones.signal ? AbortSignal.any([opciones.signal, limite]) : limite
    return fetch(uri, { ...opciones, signal })
}

// Caché de Apollo: los libros se identifican por su ISBN (no tienen campo "id").
// Es una función para que las pruebas puedan crear una caché vacía con la misma configuración.
export const crearCache = () => new InMemoryCache({ typePolicies: { Libro: { keyFields: ['isbn'] } } })

// El cliente Apollo envía las consultas GraphQL a /graphql, donde las responde el mock MSW
export const clienteApollo = new ApolloClient({
    link: new HttpLink({ uri: URL_GRAPHQL, fetch: fetchConTiempoLimite }),
    cache: crearCache(),
})
