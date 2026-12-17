// Validaciones del formato de las respuestas de las APIs.
// Evitan que la interfaz falle si el backend envía datos incompletos o con otra estructura.
const esTexto = (valor) => typeof valor === 'string' && valor.trim() !== ''
const esEnteroPositivo = (valor) => Number.isInteger(valor) && valor >= 0

export const esListaDe = (validar) => (lista) => Array.isArray(lista) && lista.every(validar)

// Género de la API REST
export const esGenero = (genero) =>
    Boolean(genero)
    && esTexto(genero.id)
    && esTexto(genero.nombre)
    && esEnteroPositivo(genero.totalLibros)

// Libro de la API REST, con sus copias
export const esLibro = (libro) =>
    Boolean(libro)
    && esTexto(libro.isbn)
    && esTexto(libro.titulo)
    && esTexto(libro.autor)
    && esTexto(libro.genero)
    && esEnteroPositivo(libro.copiasTotales)
    && esEnteroPositivo(libro.copiasPrestadas)
    && esEnteroPositivo(libro.copiasDisponibles)

// Préstamo de la API GraphQL (con el libro o con el usuario, según la consulta)
export const esPrestamo = (prestamo) =>
    Boolean(prestamo)
    && esTexto(prestamo.id)
    && esTexto(prestamo.fechaPrestamo)
    && esTexto(prestamo.fechaDevolucion)
    && typeof prestamo.devuelto === 'boolean'

// Usuario de la API GraphQL con sus préstamos
export const esUsuario = (usuario) =>
    Boolean(usuario)
    && esTexto(usuario.id)
    && esTexto(usuario.nombre)
    && esListaDe(esPrestamo)(usuario.prestamos)
