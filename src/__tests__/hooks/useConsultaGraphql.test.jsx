import { renderHook, waitFor, act } from '@testing-library/react'
import { delay, graphql } from 'msw'
import { server } from '../../mocks/server'
import { ApolloClient } from '@apollo/client'
import { ApolloProvider } from '@apollo/client/react'
import { clienteApollo, crearCache } from '../../graphql/cliente'
import { OBTENER_USUARIOS } from '../../graphql/consultas'
import { useConsultaGraphql } from '../../hooks/useConsultaGraphql'
import { esListaDe, esUsuario } from '../../utils/validaciones'

const envoltorio = ({ children }) => (
    <ApolloProvider client={new ApolloClient({ link: clienteApollo.link, cache: crearCache() })}>{children}</ApolloProvider>
)

describe('useConsultaGraphql', () => {
    test('entrega el campo pedido y al recargar mantiene los datos mientras actualiza', async () => {
        const { result } = renderHook(
            () => useConsultaGraphql(OBTENER_USUARIOS, { campo: 'usuarios', validar: esListaDe(esUsuario) }),
            { wrapper: envoltorio },
        )
        expect(result.current).toMatchObject({ cargando: true, datos: null })

        await waitFor(() => expect(result.current.datos).toHaveLength(10))
        expect(result.current).toMatchObject({ cargando: false, actualizando: false, error: null })

        // La recarga tarda un poco más: el handler espera y no responde, así MSW pasa la petición al handler original
        server.use(graphql.query('ObtenerUsuarios', async () => {
            await delay(150)
        }, { once: true }))
        act(() => result.current.recargar())
        await waitFor(() => expect(result.current.actualizando).toBe(true))
        expect(result.current.datos).toHaveLength(10)
        await waitFor(() => expect(result.current.actualizando).toBe(false))
    })
})
