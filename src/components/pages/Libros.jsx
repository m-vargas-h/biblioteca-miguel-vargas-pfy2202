import { TODOS } from '../../constants/biblioteca'
import { useGeneros } from '../../hooks/useGeneros'
import { useLibros } from '../../hooks/useLibros'
import Boton from '../Boton'
import EsqueletoTarjetas from '../EsqueletoTarjetas'
import MensajeError from '../MensajeError'
import TarjetaLibro from '../TarjetaLibro'

// Catálogo agrupado por género (como máximo 10 libros por género, los limita la API)
function Libros() {
    const generos = useGeneros()
    const libros = useLibros(TODOS)

    const cargando = generos.cargando || libros.cargando
    const error = generos.error ?? libros.error
    const reintentar = () => {
        if (generos.error) generos.recargar()
        if (libros.error) libros.recargar()
    }

    return (
        <main className="contenedor">
            <h2 className="titulo-pagina">Libros</h2>

            {cargando && !error && <EsqueletoTarjetas cantidad={6} mensaje="Cargando libros..." />}

            {error && (
                <MensajeError error={error} onReintentar={reintentar}>
                    <Boton variante="secundario" to="/">Volver al inicio</Boton>
                </MensajeError>
            )}

            {generos.datos && libros.datos && generos.datos.map(genero => {
                const delGenero = libros.datos.filter(libro => libro.genero === genero.id)
                return (
                    <section key={genero.id} aria-labelledby={`genero-${genero.id}`} className="mb-8">
                        <h3 id={`genero-${genero.id}`} className="mb-3 text-xl font-semibold">
                            {genero.nombre}{' '}
                            <span className="text-sm font-normal text-gray-600">
                                ({delGenero.length} de {genero.totalLibros})
                            </span>
                        </h3>
                        <div className="grilla">
                            {delGenero.map(libro => <TarjetaLibro key={libro.isbn} libro={libro} />)}
                        </div>
                    </section>
                )
            })}
        </main>
    )
}

export default Libros
