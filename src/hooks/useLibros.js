import { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { cargarLibros, seleccionarLibrosDeGenero } from '../store/librosSlice'

// Libros de un género desde el store de Redux; se piden a la API si aún no están
export function useLibros(genero) {
    const dispatch = useDispatch()
    const { datos, estado, error } = useSelector(seleccionarLibrosDeGenero(genero))

    useEffect(() => {
        dispatch(cargarLibros(genero))
    }, [dispatch, genero])

    const recargar = useCallback(() => dispatch(cargarLibros(genero)), [dispatch, genero])

    return { datos, cargando: estado === 'inicial' || estado === 'cargando', error, recargar }
}
