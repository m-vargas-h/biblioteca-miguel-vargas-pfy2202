import { gql } from '@apollo/client'

// Campos de un préstamo que se muestran en todas las consultas
const CAMPOS_PRESTAMO = gql`
    fragment CamposPrestamo on Prestamo {
        id
        fechaPrestamo
        fechaDevolucion
        devuelto
    }
`

// Usuarios con los libros que han pedido en préstamo
export const OBTENER_USUARIOS = gql`
    ${CAMPOS_PRESTAMO}
    query ObtenerUsuarios {
        usuarios {
            id
            nombre
            correo
            prestamos {
                ...CamposPrestamo
                libro { isbn titulo autor }
            }
        }
    }
`

// Un usuario con sus préstamos
export const OBTENER_USUARIO = gql`
    ${CAMPOS_PRESTAMO}
    query ObtenerUsuario($id: ID!) {
        usuario(id: $id) {
            id
            nombre
            correo
            prestamos {
                ...CamposPrestamo
                libro { isbn titulo autor }
            }
        }
    }
`

// Usuarios que tienen actualmente una copia del libro
export const OBTENER_PRESTAMOS_LIBRO = gql`
    ${CAMPOS_PRESTAMO}
    query ObtenerPrestamosLibro($isbn: ID!) {
        prestamosActivos(isbn: $isbn) {
            ...CamposPrestamo
            usuario { id nombre correo }
        }
    }
`

// Préstamos sin devolver de todos los libros, con el usuario que tiene cada copia
export const OBTENER_PRESTAMOS_ACTIVOS = gql`
    ${CAMPOS_PRESTAMO}
    query ObtenerPrestamosActivos {
        prestamosActivos {
            ...CamposPrestamo
            libro { isbn }
            usuario { id nombre correo }
        }
    }
`
