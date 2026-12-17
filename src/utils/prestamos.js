// Estado de los préstamos según la fecha de hoy

const dosDigitos = (numero) => String(numero).padStart(2, '0')

// Fecha local de hoy en formato "AAAA-MM-DD" (el mismo de las fechas de la API)
export function fechaHoy(fecha = new Date()) {
    return `${fecha.getFullYear()}-${dosDigitos(fecha.getMonth() + 1)}-${dosDigitos(fecha.getDate())}`
}

// "devuelto": la copia ya volvió; "atrasado": pasó la fecha de devolución; "vigente": aún está en plazo.
// Las fechas "AAAA-MM-DD" se pueden comparar como texto.
export function estadoPrestamo({ devuelto, fechaDevolucion }, hoy = fechaHoy()) {
    if (devuelto) return 'devuelto'
    return fechaDevolucion < hoy ? 'atrasado' : 'vigente'
}

// Cantidad de préstamos en cada estado
export function resumenPrestamos(prestamos, hoy = fechaHoy()) {
    const resumen = { vigente: 0, atrasado: 0, devuelto: 0 }
    prestamos.forEach(prestamo => {
        resumen[estadoPrestamo(prestamo, hoy)]++
    })
    return resumen
}

// Agrupa los préstamos por ISBN del libro: { isbn: [prestamo, ...] }
export function agruparPorIsbn(prestamos) {
    return prestamos.reduce((grupos, prestamo) => {
        const { isbn } = prestamo.libro
        grupos[isbn] = [...(grupos[isbn] ?? []), prestamo]
        return grupos
    }, {})
}
