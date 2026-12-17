import { lazy } from 'react'
import { Routes, Route } from 'react-router'
import Layout from '../components/Layout'

const Home = lazy(() => import('../components/pages/Home'))
const Libros = lazy(() => import('../components/pages/Libros'))
const DetalleLibro = lazy(() => import('../components/pages/DetalleLibro'))
const Usuarios = lazy(() => import('../components/pages/Usuarios'))
const DetalleUsuario = lazy(() => import('../components/pages/DetalleUsuario'))
const NoEncontrada = lazy(() => import('../components/pages/NoEncontrada'))

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="libros" element={<Libros />} />
                <Route path="libros/:isbn" element={<DetalleLibro />} />
                <Route path="usuarios" element={<Usuarios />} />
                <Route path="usuarios/:usuarioId" element={<DetalleUsuario />} />
                <Route path="*" element={<NoEncontrada />} />
            </Route>
        </Routes>
    )
}

export default AppRoutes
