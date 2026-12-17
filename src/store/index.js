import { configureStore } from '@reduxjs/toolkit'
import generosReducer from './generosSlice'
import librosReducer from './librosSlice'
import filtrosReducer from './filtrosSlice'

// Crea el store de Redux; "estadoInicial" permite partir de un estado conocido (por ejemplo, en las pruebas)
export const crearStore = (estadoInicial) => configureStore({
    reducer: {
        generos: generosReducer,
        libros: librosReducer,
        filtros: filtrosReducer,
    },
    preloadedState: estadoInicial,
})

export const store = crearStore()
