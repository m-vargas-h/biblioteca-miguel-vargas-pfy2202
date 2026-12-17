import { Link } from 'react-router'
import { useDispatch } from 'react-redux'
import { TODOS } from '../../constants/biblioteca'
import { useGeneros } from '../../hooks/useGeneros'
import { seleccionarGenero } from '../../store/filtrosSlice'
import { pluralizar } from '../../utils/formato'
import Boton from '../Boton'
import MensajeError from '../MensajeError'

function Home() {
    const dispatch = useDispatch()
    const { datos: generos, cargando, error, recargar } = useGeneros()

    return (
        <main className="contenedor">
            <section className="tarjeta mb-8 bg-marca-50 p-8 text-center">
                <h2 className="mb-3 text-3xl font-bold text-marca-900">Préstamos y disponibilidad en un solo lugar</h2>
                <p className="mx-auto mb-6 max-w-xl text-gray-700">
                    Revisa el catálogo de la biblioteca por género, cuántas copias de cada libro están prestadas
                    o disponibles, y qué libros tiene en préstamo cada usuario.
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                    <Boton to="/libros" onClick={() => dispatch(seleccionarGenero(TODOS))}>Ver libros</Boton>
                    <Boton variante="secundario" to="/usuarios">Ver usuarios</Boton>
                </div>
            </section>

            <section>
                <h3 className="mb-3 text-lg font-semibold">Géneros</h3>

                {cargando && (
                    <div role="status" aria-label="Cargando géneros" className="flex animate-pulse flex-wrap gap-2">
                        {Array.from({ length: 5 }, (_, i) => (
                            <span key={i} className="h-9 w-32 rounded-full bg-gray-200" />
                        ))}
                    </div>
                )}

                {error && <MensajeError error={error} onReintentar={recargar} />}

                {generos && (
                    <ul className="flex flex-wrap gap-2">
                        {generos.map(genero => (
                            <li key={genero.id}>
                                <Link
                                    to="/libros"
                                    onClick={() => dispatch(seleccionarGenero(genero.id))}
                                    className="block rounded-full border border-marca-300 bg-white px-4 py-2 text-sm font-medium text-marca-800 hover:bg-marca-50"
                                >
                                    {genero.nombre} ({pluralizar(genero.totalLibros, 'libro', 'libros')})
                                </Link>
                            </li>
                        ))}
                    </ul>
                )}
            </section>
        </main>
    )
}

export default Home
