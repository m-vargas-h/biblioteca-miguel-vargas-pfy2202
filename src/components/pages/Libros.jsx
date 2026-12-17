import { useDispatch, useSelector } from 'react-redux'
import { MAX_LIBROS_POR_GENERO, TODOS } from '../../constants/biblioteca'
import { OBTENER_PRESTAMOS_ACTIVOS } from '../../graphql/consultas'
import { useConsultaGraphql } from '../../hooks/useConsultaGraphql'
import { useGeneros } from '../../hooks/useGeneros'
import { useLibros } from '../../hooks/useLibros'
import { seleccionarFiltroGenero, seleccionarGenero } from '../../store/filtrosSlice'
import { agruparPorIsbn } from '../../utils/prestamos'
import { esListaDe, esPrestamoActivo } from '../../utils/validaciones'
import Boton from '../Boton'
import EsqueletoTarjetas from '../EsqueletoTarjetas'
import FiltroOpciones from '../FiltroOpciones'
import MensajeError from '../MensajeError'
import TarjetaLibro from '../TarjetaLibro'

const validarPrestamos = esListaDe(esPrestamoActivo)

// Catálogo filtrado por género: los libros llegan por REST (máximo 10 por género)
// y los usuarios que tienen cada copia, por GraphQL. El género elegido se guarda en Redux.
function Libros() {
    const dispatch = useDispatch()
    const genero = useSelector(seleccionarFiltroGenero)
    const generos = useGeneros()
    const libros = useLibros(genero)
    const prestamos = useConsultaGraphql(OBTENER_PRESTAMOS_ACTIVOS, { campo: 'prestamosActivos', validar: validarPrestamos })

    const cargando = generos.cargando || libros.cargando
    const error = generos.error ?? libros.error
    const reintentar = () => {
        if (generos.error) generos.recargar()
        if (libros.error) libros.recargar()
    }

    const cambiarGenero = (nuevo) => dispatch(seleccionarGenero(nuevo))

    const opciones = [{ valor: TODOS, texto: 'Todos' }, ...(generos.datos ?? []).map(g => ({ valor: g.id, texto: g.nombre }))]
    const visibles = (generos.datos ?? []).filter(g => genero === TODOS || g.id === genero)
    const prestamosPorIsbn = prestamos.datos ? agruparPorIsbn(prestamos.datos) : null

    return (
        <main className="contenedor">
            <h2 className="titulo-pagina">Libros</h2>

            {generos.datos && (
                <div className="mb-6">
                    <FiltroOpciones
                        etiqueta="Filtrar por género"
                        opciones={opciones}
                        seleccionada={genero}
                        onSeleccionar={cambiarGenero}
                    />
                </div>
            )}

            {prestamos.error && (
                <div role="alert" className="alerta-advertencia mb-4 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm">
                        <strong>{prestamos.error.titulo}.</strong> No se pudo obtener qué usuarios tienen las copias prestadas.
                    </p>
                    {prestamos.error.reintentable && (
                        <button type="button" className="enlace text-sm" onClick={prestamos.recargar}>Reintentar</button>
                    )}
                </div>
            )}

            {cargando && !error && <EsqueletoTarjetas cantidad={6} mensaje="Cargando libros..." />}

            {error && (
                <MensajeError error={error} onReintentar={reintentar}>
                    <Boton variante="secundario" to="/">Volver al inicio</Boton>
                </MensajeError>
            )}

            {!cargando && !error && visibles.map(({ id, nombre, totalLibros }) => {
                const delGenero = libros.datos.filter(libro => libro.genero === id)
                return (
                    <section key={id} aria-labelledby={`genero-${id}`} data-testid="seccion-genero" className="mb-8">
                        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                            <h3 id={`genero-${id}`} className="text-xl font-semibold">
                                {nombre}{' '}
                                <span className="text-sm font-normal text-gray-600">({delGenero.length} de {totalLibros})</span>
                            </h3>
                            {genero === TODOS && (
                                <button type="button" className="enlace text-sm" onClick={() => cambiarGenero(id)}>
                                    Ver solo {nombre}
                                </button>
                            )}
                        </div>
                        {totalLibros > MAX_LIBROS_POR_GENERO && (
                            <p className="mb-3 text-sm text-gray-600">
                                Se muestran los primeros {MAX_LIBROS_POR_GENERO} libros del género.
                            </p>
                        )}
                        <div className="grilla">
                            {delGenero.map(libro => (
                                <TarjetaLibro
                                    key={libro.isbn}
                                    libro={libro}
                                    prestamos={prestamosPorIsbn ? (prestamosPorIsbn[libro.isbn] ?? []) : null}
                                    cargandoPrestamos={prestamos.cargando}
                                />
                            ))}
                        </div>
                    </section>
                )
            })}
        </main>
    )
}

export default Libros
