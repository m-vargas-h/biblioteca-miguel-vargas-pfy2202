import { Link } from 'react-router'
import Boton from './Boton'
import EstadoCopias from './EstadoCopias'
import PrestatariosLibro from './PrestatariosLibro'

// Tarjeta de un libro: título, autor, ISBN, copias y usuarios que tienen las copias prestadas
function TarjetaLibro({ libro, prestamos, cargandoPrestamos }) {
    const { isbn, titulo, autor, anio } = libro

    return (
        <article data-testid="tarjeta-libro" className="tarjeta flex flex-col gap-3 p-5">
            <div>
                <h4 className="text-lg font-semibold">
                    <Link to={`/libros/${isbn}`} className="hover:text-marca-700 hover:underline">{titulo}</Link>
                </h4>
                <p className="text-sm text-gray-700">{autor}{anio ? ` · ${anio}` : ''}</p>
                <p className="text-xs text-gray-500">ISBN {isbn}</p>
            </div>
            <EstadoCopias libro={libro} />
            <PrestatariosLibro prestamos={prestamos} cargando={cargandoPrestamos} />
            <Boton variante="secundario" to={`/libros/${isbn}`} className="mt-auto">Ver detalle</Boton>
        </article>
    )
}

export default TarjetaLibro
