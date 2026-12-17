import { Link } from 'react-router'

// Ruta de navegación: "Libros / Rayuela"
function RutaNavegacion({ enlace, texto, actual }) {
    return (
        <nav aria-label="Ruta de navegación" className="mb-4 text-sm text-gray-600">
            <Link to={enlace} className="enlace">{texto}</Link>
            {actual && <>{' / '}<span>{actual}</span></>}
        </nav>
    )
}

export default RutaNavegacion
