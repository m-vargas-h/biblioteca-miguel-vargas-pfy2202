import { useParams } from 'react-router'
import { OBTENER_PRESTAMOS_LIBRO } from '../../graphql/consultas'
import { useConsultaGraphql } from '../../hooks/useConsultaGraphql'
import { useGeneros } from '../../hooks/useGeneros'
import { useLibro } from '../../hooks/useLibro'
import { esListaDe, esPrestamoConUsuario } from '../../utils/validaciones'
import Boton from '../Boton'
import Cargando from '../Cargando'
import EstadoCopias from '../EstadoCopias'
import MensajeError from '../MensajeError'
import RutaNavegacion from '../RutaNavegacion'
import TablaPrestamos from '../TablaPrestamos'

const validarPrestamos = esListaDe(esPrestamoConUsuario)

// Usuarios con copias prestadas del libro (API GraphQL)
function PrestamosLibro({ isbn }) {
    const { datos: prestamos, cargando, error, recargar } = useConsultaGraphql(OBTENER_PRESTAMOS_LIBRO, {
        variables: { isbn },
        campo: 'prestamosActivos',
        validar: validarPrestamos,
    })

    if (cargando) return <Cargando mensaje="Cargando préstamos..." />
    if (error) return <MensajeError error={error} onReintentar={recargar} />
    if (prestamos.length === 0) {
        return <p className="alerta-info">Todas las copias de este libro están disponibles.</p>
    }
    return <TablaPrestamos prestamos={prestamos} mostrar="usuario" etiqueta="Usuarios con copias prestadas" />
}

// Detalle de un libro: datos y copias por REST, préstamos activos por GraphQL
function DetalleLibro() {
    const { isbn } = useParams()
    const { datos: libro, cargando, error, recargar } = useLibro(isbn)
    const { datos: generos } = useGeneros()

    const volver = <Boton variante="secundario" to="/libros">Volver a libros</Boton>

    if (cargando) {
        return <main className="contenedor"><Cargando mensaje="Cargando libro..." /></main>
    }

    if (error) {
        return (
            <main className="contenedor">
                <MensajeError error={error} onReintentar={recargar}>{volver}</MensajeError>
            </main>
        )
    }

    const { titulo, autor, anio, genero } = libro
    const nombreGenero = generos?.find(g => g.id === genero)?.nombre ?? genero

    return (
        <main className="contenedor">
            <RutaNavegacion enlace="/libros" texto="Libros" actual={titulo} />

            <section data-testid="detalle-libro" className="tarjeta mb-8 overflow-hidden">
                <div className="bg-marca-700 px-5 py-4 text-white">
                    <h2 className="text-2xl font-bold">{titulo}</h2>
                    <p className="text-marca-100">{autor}{anio ? ` · ${anio}` : ''}</p>
                </div>
                <dl className="grid gap-4 p-5 sm:grid-cols-3">
                    <div>
                        <dt className="text-xs font-semibold uppercase text-gray-500">ISBN</dt>
                        <dd>{isbn}</dd>
                    </div>
                    <div>
                        <dt className="text-xs font-semibold uppercase text-gray-500">Género</dt>
                        <dd>{nombreGenero}</dd>
                    </div>
                    <div>
                        <dt className="mb-1 text-xs font-semibold uppercase text-gray-500">Copias</dt>
                        <dd><EstadoCopias libro={libro} /></dd>
                    </div>
                </dl>
            </section>

            <section aria-labelledby="titulo-prestamos">
                <h3 id="titulo-prestamos" className="mb-4 text-xl font-semibold">Copias prestadas actualmente</h3>
                <PrestamosLibro isbn={isbn} />
            </section>

            <div className="mt-8">{volver}</div>
        </main>
    )
}

export default DetalleLibro
