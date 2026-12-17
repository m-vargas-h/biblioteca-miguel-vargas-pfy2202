import { createSlice } from '@reduxjs/toolkit'
import { TODOS } from '../constants/biblioteca'

// Filtro del catálogo: género seleccionado
const filtrosSlice = createSlice({
    name: 'filtros',
    initialState: { genero: TODOS },
    reducers: {
        seleccionarGenero: (state, action) => {
            state.genero = action.payload
        },
    },
})

export const { seleccionarGenero } = filtrosSlice.actions

export const seleccionarFiltroGenero = (state) => state.filtros.genero

export default filtrosSlice.reducer
