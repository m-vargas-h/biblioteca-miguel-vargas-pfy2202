import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { obtenerGeneros } from '../api/bibliotecaApi'
import { serializarError } from '../api/errores'

// Géneros literarios con la cantidad de libros de cada uno (API REST)
export const cargarGeneros = createAsyncThunk(
    'generos/cargar',
    async (_, { signal, rejectWithValue }) => {
        try {
            return await obtenerGeneros(signal)
        } catch (error) {
            return rejectWithValue(serializarError(error))
        }
    },
    {
        // No se repite la petición si ya está en curso o si los datos ya llegaron
        condition: (_, { getState }) => !['cargando', 'exito'].includes(getState().generos.estado),
    },
)

const estadoInicial = { datos: null, estado: 'inicial', error: null }

const generosSlice = createSlice({
    name: 'generos',
    initialState: estadoInicial,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(cargarGeneros.pending, (state) => {
                state.estado = 'cargando'
                state.error = null
            })
            .addCase(cargarGeneros.fulfilled, (state, action) => {
                state.estado = 'exito'
                state.datos = action.payload
            })
            .addCase(cargarGeneros.rejected, (state, action) => {
                state.estado = 'error'
                state.error = action.payload
            })
    },
})

export const seleccionarGeneros = (state) => state.generos

export default generosSlice.reducer
