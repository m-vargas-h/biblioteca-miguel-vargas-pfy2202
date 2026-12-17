// Copias disponibles y prestadas de un libro
function EstadoCopias({ libro }) {
    const { copiasTotales, copiasPrestadas, copiasDisponibles } = libro
    const agotado = copiasDisponibles === 0

    return (
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <span className={'rounded-full px-2.5 py-1 ' + (agotado ? 'bg-red-100 text-red-800' : 'bg-marca-100 text-marca-800')}>
                {agotado ? 'Sin copias disponibles' : `${copiasDisponibles} de ${copiasTotales} disponibles`}
            </span>
            <span className="rounded-full bg-gray-100 px-2.5 py-1 text-gray-700">
                {copiasPrestadas} {copiasPrestadas === 1 ? 'prestada' : 'prestadas'}
            </span>
        </div>
    )
}

export default EstadoCopias
