import { pedir } from './clienteApi'
import { ErrorApi } from './errores'
import { TODOS } from '../constants/biblioteca'
import { esGenero, esLibro, esListaDe } from '../utils/validaciones'

// Rutas de la API REST de la biblioteca (servida por el mock MSW)
export const RUTAS = {
    generos: '/generos',
    libros: (genero) => (genero && genero !== TODOS ? `/libros?genero=${encodeURIComponent(genero)}` : '/libros'),
    libro: (isbn) => `/libros/${encodeURIComponent(isbn)}`,
}

// Pide una ruta y comprueba que la respuesta tenga el formato esperado
async function solicitar(ruta, validar, signal) {
    const datos = await pedir(ruta, signal)
    if (!validar(datos)) {
        throw new ErrorApi('formatoInvalido', 'Los datos recibidos no tienen la estructura esperada.')
    }
    return datos
}

export const obtenerGeneros = (signal) => solicitar(RUTAS.generos, esListaDe(esGenero), signal)

export const obtenerLibros = (genero, signal) => solicitar(RUTAS.libros(genero), esListaDe(esLibro), signal)

export const obtenerLibro = (isbn, signal) => solicitar(RUTAS.libro(isbn), esLibro, signal)
