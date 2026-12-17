import { Link } from 'react-router'
import { OBTENER_USUARIOS } from '../../graphql/consultas'
import { useConsultaGraphql } from '../../hooks/useConsultaGraphql'
import { formatearFecha } from '../../utils/formato'
import { esListaDe, esUsuario } from '../../utils/validaciones'
import Boton from '../Boton'
import EsqueletoTarjetas from '../EsqueletoTarjetas'
import EstadoPrestamo from '../EstadoPrestamo'
import MensajeError from '../MensajeError'
import ResumenPrestamos from '../ResumenPrestamos'

const validarUsuarios = esListaDe(esUsuario)

// Usuarios con los libros que han pedido en préstamo (API GraphQL)
function Usuarios() {
    const { datos: usuarios, cargando, error, recargar } =
        useConsultaGraphql(OBTENER_USUARIOS, { campo: 'usuarios', validar: validarUsuarios })

    return (
        <main className="contenedor">
            <h2 className="titulo-pagina">Usuarios</h2>

            {cargando && <EsqueletoTarjetas cantidad={6} mensaje="Cargando usuarios..." />}

            {error && (
                <MensajeError error={error} onReintentar={recargar}>
                    <Boton variante="secundario" to="/">Volver al inicio</Boton>
                </MensajeError>
            )}

            {usuarios && (
                <div className="grilla">
                    {usuarios.map(usuario => (
                        <article key={usuario.id} data-testid="tarjeta-usuario" className="tarjeta flex flex-col gap-3 p-5">
                            <div>
                                <h3 className="text-lg font-semibold">
                                    <Link to={`/usuarios/${usuario.id}`} className="hover:text-marca-700 hover:underline">
                                        {usuario.nombre}
                                    </Link>
                                </h3>
                                <p className="text-sm text-gray-600">{usuario.correo}</p>
                            </div>
                            <ResumenPrestamos prestamos={usuario.prestamos} />
                            <ul className="space-y-2 text-sm">
                                {usuario.prestamos.map(prestamo => (
                                    <li key={prestamo.id} className="border-t border-gray-100 pt-2">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <Link to={`/libros/${prestamo.libro.isbn}`} className="enlace">{prestamo.libro.titulo}</Link>
                                            <EstadoPrestamo prestamo={prestamo} />
                                        </div>
                                        <p className="text-xs text-gray-600">
                                            {prestamo.libro.autor} · ISBN {prestamo.libro.isbn}
                                        </p>
                                        <p className="text-xs text-gray-600">
                                            Préstamo: {formatearFecha(prestamo.fechaPrestamo)} · Devolución: {formatearFecha(prestamo.fechaDevolucion)}
                                        </p>
                                    </li>
                                ))}
                            </ul>
                            <Boton variante="secundario" to={`/usuarios/${usuario.id}`} className="mt-auto">Ver detalle</Boton>
                        </article>
                    ))}
                </div>
            )}
        </main>
    )
}

export default Usuarios
