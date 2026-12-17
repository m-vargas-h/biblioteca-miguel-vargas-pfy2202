// Devuelve "1 libro" / "3 libros"
export const pluralizar = (cantidad, singular, plural) => `${cantidad} ${cantidad === 1 ? singular : plural}`

// Fecha "AAAA-MM-DD" en formato local de Chile: "16 dic 2026".
// Se fija el mediodía para que la zona horaria no la mueva al día anterior.
export const formatearFecha = (fecha) =>
    new Date(`${fecha}T12:00:00`).toLocaleDateString('es-CL', { day: 'numeric', month: 'short', year: 'numeric' })
