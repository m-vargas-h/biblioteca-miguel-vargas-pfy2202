import { Link } from 'react-router'
import { formatearFecha } from '../utils/formato'
import EstadoPrestamo from './EstadoPrestamo'

// Columnas según lo que se muestra: el libro prestado (detalle de usuario) o el usuario que lo tiene (detalle de libro)
const COLUMNAS = {
    libro: [
        { titulo: 'Libro', celda: (p) => <Link to={`/libros/${p.libro.isbn}`} className="enlace">{p.libro.titulo}</Link> },
        { titulo: 'Autor', celda: (p) => p.libro.autor },
        { titulo: 'ISBN', celda: (p) => <span className="whitespace-nowrap">{p.libro.isbn}</span> },
    ],
    usuario: [
        { titulo: 'Usuario', celda: (p) => <Link to={`/usuarios/${p.usuario.id}`} className="enlace">{p.usuario.nombre}</Link> },
        { titulo: 'Correo', celda: (p) => p.usuario.correo },
    ],
}

// Tabla de préstamos con fechas y estado; en pantallas pequeñas se desplaza horizontalmente
function TablaPrestamos({ prestamos, mostrar, etiqueta }) {
    const columnas = [
        ...COLUMNAS[mostrar],
        { titulo: 'Préstamo', celda: (p) => <span className="whitespace-nowrap">{formatearFecha(p.fechaPrestamo)}</span> },
        { titulo: 'Devolución', celda: (p) => <span className="whitespace-nowrap">{formatearFecha(p.fechaDevolucion)}</span> },
        { titulo: 'Estado', celda: (p) => <EstadoPrestamo prestamo={p} /> },
    ]

    return (
        <div className="tarjeta overflow-x-auto">
            <table className="w-full text-left text-sm" aria-label={etiqueta}>
                <thead className="bg-gray-50 text-xs uppercase text-gray-600">
                    <tr>
                        {columnas.map(({ titulo }) => <th key={titulo} scope="col" className="px-4 py-3">{titulo}</th>)}
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {prestamos.map(prestamo => (
                        <tr key={prestamo.id}>
                            {columnas.map(({ titulo, celda }) => <td key={titulo} className="px-4 py-3">{celda(prestamo)}</td>)}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default TablaPrestamos
