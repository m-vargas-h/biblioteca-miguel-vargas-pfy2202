import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { obtenerLibro, obtenerLibros } from '../api/bibliotecaApi'
import { serializarError } from '../api/errores'
import { TODOS } from '../constants/biblioteca'

// Estado de una consulta mientras no se ha pedido
export const CONSULTA_INICIAL = { datos: null, estado: 'inicial', error: null }

// Las listas se guardan por género ("todos" cuando no hay filtro)
export const claveGenero = (genero) => genero ?? TODOS

// Solo se pide si la consulta no está en curso ni tiene datos (al reintentar tras un error sí se pide)
const debePedir = (consulta) => !['cargando', 'exito'].includes(consulta?.estado)

// Libros de un género, como máximo 10 (API REST)
export const cargarLibros = createAsyncThunk(
    'libros/cargarLista',
    async (genero, { signal, rejectWithValue }) => {
        try {
            return await obtenerLibros(genero, signal)
        } catch (error) {
            return rejectWithValue(serializarError(error))
        }
    },
    { condition: (genero, { getState }) => debePedir(getState().libros.porGenero[claveGenero(genero)]) },
)

// Un libro por su ISBN (API REST)
export const cargarLibro = createAsyncThunk(
    'libros/cargarDetalle',
    async (isbn, { signal, rejectWithValue }) => {
        try {
            return await obtenerLibro(isbn, signal)
        } catch (error) {
            return rejectWithValue(serializarError(error))
        }
    },
    { condition: (isbn, { getState }) => debePedir(getState().libros.detalle[isbn]) },
)

// Agrega a "builder" los tres estados de un thunk; "ubicar" indica dónde se guarda cada consulta
function registrarConsulta(builder, thunk, ubicar) {
    builder
        .addCase(thunk.pending, (state, action) => {
            const [coleccion, clave] = ubicar(state, action.meta.arg)
            coleccion[clave] = { ...(coleccion[clave] ?? CONSULTA_INICIAL), estado: 'cargando', error: null }
        })
        .addCase(thunk.fulfilled, (state, action) => {
            const [coleccion, clave] = ubicar(state, action.meta.arg)
            coleccion[clave] = { datos: action.payload, estado: 'exito', error: null }
        })
        .addCase(thunk.rejected, (state, action) => {
            const [coleccion, clave] = ubicar(state, action.meta.arg)
            coleccion[clave] = { ...coleccion[clave], estado: 'error', error: action.payload }
        })
}

const librosSlice = createSlice({
    name: 'libros',
    initialState: { porGenero: {}, detalle: {} },
    reducers: {},
    extraReducers: (builder) => {
        registrarConsulta(builder, cargarLibros, (state, genero) => [state.porGenero, claveGenero(genero)])
        registrarConsulta(builder, cargarLibro, (state, isbn) => [state.detalle, isbn])
    },
})

export const seleccionarLibrosDeGenero = (genero) => (state) =>
    state.libros.porGenero[claveGenero(genero)] ?? CONSULTA_INICIAL

export const seleccionarLibro = (isbn) => (state) => state.libros.detalle[isbn] ?? CONSULTA_INICIAL

export default librosSlice.reducer
