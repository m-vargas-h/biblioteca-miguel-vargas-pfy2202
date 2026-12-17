import { OBTENER_USUARIOS } from '../../graphql/consultas'
import { useConsultaGraphql } from '../../hooks/useConsultaGraphql'
import { formatearFecha, pluralizar } from '../../utils/formato'
import { esListaDe, esUsuario } from '../../utils/validaciones'
import EsqueletoTarjetas from '../EsqueletoTarjetas'
import MensajeError from '../MensajeError'

const validarUsuarios = esListaDe(esUsuario)

// Usuarios con los libros que han pedido en préstamo (API GraphQL)
function Usuarios() {
    const { datos: usuarios, cargando, error, recargar } =
        useConsultaGraphql(OBTENER_USUARIOS, { campo: 'usuarios', validar: validarUsuarios })

    return (
        <main className="contenedor">
            <h2 className="titulo-pagina">Usuarios</h2>

            {cargando && <EsqueletoTarjetas cantidad={6} mensaje="Cargando usuarios..." />}

            {error && <MensajeError error={error} onReintentar={recargar} />}

            {usuarios && (
                <div className="grilla">
                    {usuarios.map(usuario => {
                        const activos = usuario.prestamos.filter(p => !p.devuelto).length
                        return (
                            <article key={usuario.id} data-testid="tarjeta-usuario" className="tarjeta p-5">
                                <h3 className="text-lg font-semibold">{usuario.nombre}</h3>
                                <p className="mb-3 text-sm text-gray-600">{usuario.correo}</p>
                                <p className="mb-2 text-sm font-medium">
                                    {pluralizar(activos, 'libro prestado', 'libros prestados')}
                                </p>
                                <ul className="space-y-2 text-sm">
                                    {usuario.prestamos.map(prestamo => (
                                        <li key={prestamo.id} className="border-t border-gray-100 pt-2">
                                            <p className="font-medium">{prestamo.libro.titulo}</p>
                                            <p className="text-xs text-gray-600">
                                                {prestamo.libro.autor} · ISBN {prestamo.libro.isbn}
                                            </p>
                                            <p className="text-xs text-gray-600">
                                                {formatearFecha(prestamo.fechaPrestamo)} → {formatearFecha(prestamo.fechaDevolucion)}
                                                {prestamo.devuelto ? ' · Devuelto' : ' · En préstamo'}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            </article>
                        )
                    })}
                </div>
            )}
        </main>
    )
}

export default Usuarios
