import { BrowserRouter as Router } from 'react-router'
import { Provider } from 'react-redux'
import { ApolloProvider } from '@apollo/client/react'
import { store } from './store'
import { clienteApollo } from './graphql/cliente'
import AppRoutes from './routes/AppRoutes'

// Proveedores de la aplicación: Redux (estado global y datos REST), Apollo (GraphQL) y React Router
function App() {
    return (
        <Provider store={store}>
            <ApolloProvider client={clienteApollo}>
                <Router basename={import.meta.env.BASE_URL}>
                    <AppRoutes />
                </Router>
            </ApolloProvider>
        </Provider>
    )
}

export default App
