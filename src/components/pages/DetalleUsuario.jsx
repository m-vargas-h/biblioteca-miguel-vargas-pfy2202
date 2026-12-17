import { useParams } from 'react-router'
import { OBTENER_USUARIO } from '../../graphql/consultas'
import { useConsultaGraphql } from '../../hooks/useConsultaGraphql'
import { esUsuario } from '../../utils/validaciones'
import Boton from '../Boton'
import Cargando from '../Cargando'
import MensajeError from '../MensajeError'
import ResumenPrestamos from '../ResumenPrestamos'
import RutaNavegacion from '../RutaNavegacion'
import TablaPrestamos from '../TablaPrestamos'

// Detalle de un usuario con todos sus préstamos (API GraphQL)
function DetalleUsuario() {
    const { usuarioId } = useParams()
    const { datos: usuario, cargando, error, recargar } = useConsultaGraphql(OBTENER_USUARIO, {
        variables: { id: usuarioId },
        campo: 'usuario',
        validar: esUsuario,
    })

    const volver = <Boton variante="secundario" to="/usuarios">Volver a usuarios</Boton>

    if (cargando) {
        return <main className="contenedor"><Cargando mensaje="Cargando usuario..." /></main>
    }

    if (error) {
        return (
            <main className="contenedor">
                <MensajeError error={error} onReintentar={recargar}>{volver}</MensajeError>
            </main>
        )
    }

    return (
        <main className="contenedor">
            <RutaNavegacion enlace="/usuarios" texto="Usuarios" actual={usuario.nombre} />

            <section data-testid="detalle-usuario" className="tarjeta mb-8 overflow-hidden">
                <div className="bg-marca-700 px-5 py-4 text-white">
                    <h2 className="text-2xl font-bold">{usuario.nombre}</h2>
                    <p className="text-marca-100">{usuario.correo}</p>
                </div>
                <div className="p-5 sm:max-w-md">
                    <ResumenPrestamos prestamos={usuario.prestamos} />
                </div>
            </section>

            <section aria-labelledby="titulo-prestamos">
                <h3 id="titulo-prestamos" className="mb-4 text-xl font-semibold">Libros solicitados</h3>
                {usuario.prestamos.length === 0
                    ? <p className="alerta-info">Este usuario no ha pedido libros en préstamo.</p>
                    : <TablaPrestamos prestamos={usuario.prestamos} mostrar="libro" etiqueta="Libros solicitados por el usuario" />}
            </section>

            <div className="mt-8">{volver}</div>
        </main>
    )
}

export default DetalleUsuario
