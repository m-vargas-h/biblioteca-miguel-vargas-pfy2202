import EstadoCopias from './EstadoCopias'

// Tarjeta de un libro: título, autor, ISBN y copias
function TarjetaLibro({ libro }) {
    const { isbn, titulo, autor, anio } = libro

    return (
        <article data-testid="tarjeta-libro" className="tarjeta flex flex-col gap-3 p-5">
            <div>
                <h4 className="text-lg font-semibold">{titulo}</h4>
                <p className="text-sm text-gray-700">{autor}{anio ? ` · ${anio}` : ''}</p>
                <p className="text-xs text-gray-500">ISBN {isbn}</p>
            </div>
            <EstadoCopias libro={libro} />
        </article>
    )
}

export default TarjetaLibro
