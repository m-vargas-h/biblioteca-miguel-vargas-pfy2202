import { resumenPrestamos } from '../utils/prestamos'

// Cantidad de préstamos vigentes, atrasados y devueltos
function ResumenPrestamos({ prestamos }) {
    const { vigente, atrasado, devuelto } = resumenPrestamos(prestamos)
    const datos = [
        { texto: 'En préstamo', valor: vigente + atrasado, clases: 'text-marca-800' },
        { texto: 'Atrasados', valor: atrasado, clases: atrasado > 0 ? 'text-red-700' : 'text-gray-800' },
        { texto: 'Devueltos', valor: devuelto, clases: 'text-gray-800' },
    ]

    return (
        <dl className="grid grid-cols-3 gap-2 text-center">
            {datos.map(({ texto, valor, clases }) => (
                <div key={texto} className="rounded-md bg-gray-50 px-2 py-2">
                    <dd className={`text-xl font-bold ${clases}`}>{valor}</dd>
                    <dt className="text-xs text-gray-600">{texto}</dt>
                </div>
            ))}
        </dl>
    )
}

export default ResumenPrestamos
