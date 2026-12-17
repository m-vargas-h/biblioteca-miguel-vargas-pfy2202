import { useCallback, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { cargarGeneros, seleccionarGeneros } from '../store/generosSlice'

// Géneros desde el store de Redux; se piden a la API la primera vez que se usan
export function useGeneros() {
    const dispatch = useDispatch()
    const { datos, estado, error } = useSelector(seleccionarGeneros)

    useEffect(() => {
        dispatch(cargarGeneros())
    }, [dispatch])

    const recargar = useCallback(() => dispatch(cargarGeneros()), [dispatch])

    return { datos, cargando: estado === 'inicial' || estado === 'cargando', error, recargar }
}
