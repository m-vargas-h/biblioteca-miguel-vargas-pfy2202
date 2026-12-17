import { Link } from 'react-router'
import { formatearFecha } from '../utils/formato'
import EstadoPrestamo from './EstadoPrestamo'

// Usuarios que tienen actualmente una copia del libro (datos de la API GraphQL).
// "prestamos" es null mientras la consulta está en curso o si falló.
function PrestatariosLibro({ prestamos, cargando }) {
    if (cargando) return <p className="text-xs text-gray-500">Consultando préstamos...</p>
    if (!prestamos) return null
    if (prestamos.length === 0) return <p className="text-xs text-gray-500">Sin préstamos activos.</p>

    return (
        <div>
            <p className="mb-1 text-xs font-semibold text-gray-700">Prestado a:</p>
            <ul className="space-y-1 text-xs">
                {prestamos.map(prestamo => (
                    <li key={prestamo.id} className="flex flex-wrap items-center gap-x-2 gap-y-1">
                        <Link to={`/usuarios/${prestamo.usuario.id}`} className="enlace">{prestamo.usuario.nombre}</Link>
                        <span className="text-gray-500">hasta el {formatearFecha(prestamo.fechaDevolucion)}</span>
                        <EstadoPrestamo prestamo={prestamo} />
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default PrestatariosLibro
