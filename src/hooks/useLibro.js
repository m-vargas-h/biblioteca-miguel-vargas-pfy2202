import { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { cargarLibro, seleccionarLibro } from '../store/librosSlice'

// Un libro desde el store de Redux; se pide a la API si aún no está
export function useLibro(isbn) {
    const dispatch = useDispatch()
    const { datos, estado, error } = useSelector(seleccionarLibro(isbn))

    useEffect(() => {
        dispatch(cargarLibro(isbn))
    }, [dispatch, isbn])

    const recargar = useCallback(() => dispatch(cargarLibro(isbn)), [dispatch, isbn])

    return { datos, cargando: estado === 'inicial' || estado === 'cargando', error, recargar }
}
