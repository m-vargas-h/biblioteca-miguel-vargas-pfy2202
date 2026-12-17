import { estadoPrestamo } from '../utils/prestamos'

const ESTADOS = {
    vigente: { texto: 'Vigente', clases: 'bg-marca-100 text-marca-800' },
    atrasado: { texto: 'Atrasado', clases: 'bg-red-100 text-red-800' },
    devuelto: { texto: 'Devuelto', clases: 'bg-gray-100 text-gray-700' },
}

// Etiqueta con el estado de un préstamo: vigente, atrasado o devuelto
function EstadoPrestamo({ prestamo }) {
    const { texto, clases } = ESTADOS[estadoPrestamo(prestamo)]
    return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${clases}`}>{texto}</span>
}

export default EstadoPrestamo
