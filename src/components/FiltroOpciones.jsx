// Grupo de botones para elegir una opción; cada opción es { valor, texto }
function FiltroOpciones({ etiqueta, opciones, seleccionada, onSeleccionar }) {
    const clases = (activa) =>
        'rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ' +
        (activa
            ? 'border-marca-600 bg-marca-600 text-white'
            : 'border-gray-300 bg-white text-gray-700 hover:border-marca-300 hover:bg-marca-50')

    return (
        <div role="group" aria-label={etiqueta} className="flex flex-wrap gap-2">
            {opciones.map(({ valor, texto }) => (
                <button
                    key={valor}
                    type="button"
                    aria-pressed={valor === seleccionada}
                    className={clases(valor === seleccionada)}
                    onClick={() => onSeleccionar(valor)}
                >
                    {texto}
                </button>
            ))}
        </div>
    )
}

export default FiltroOpciones
