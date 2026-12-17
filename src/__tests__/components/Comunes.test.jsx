import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Boton from '../../components/Boton'
import Cargando from '../../components/Cargando'
import CargandoPagina from '../../components/CargandoPagina'
import EsqueletoTarjetas from '../../components/EsqueletoTarjetas'
import IndicadorActualizando from '../../components/IndicadorActualizando'
import MensajeError from '../../components/MensajeError'
import RutaNavegacion from '../../components/RutaNavegacion'
import { serializarError, ErrorApi } from '../../api/errores'
import { renderizar } from '../../test-utils/renderizar'

describe('componentes comunes', () => {
    test('Boton se muestra como botón o como enlace según reciba "to"', async () => {
        const onClick = jest.fn()
        renderizar(<><Boton onClick={onClick}>Aceptar</Boton><Boton variante="secundario" to="/libros">Ir</Boton></>)
        await userEvent.click(screen.getByRole('button', { name: 'Aceptar' }))
        expect(onClick).toHaveBeenCalled()
        expect(screen.getByRole('button', { name: 'Aceptar' })).toHaveClass('btn btn-primario')
        expect(screen.getByRole('link', { name: 'Ir' })).toHaveClass('btn-secundario')
    })

    test('indicadores de carga', () => {
        render(<><Cargando /><Cargando mensaje="Cargando libro..." /><CargandoPagina /><IndicadorActualizando /><EsqueletoTarjetas cantidad={2} /></>)
        expect(screen.getByText('Cargando...', { selector: 'span' })).toBeInTheDocument()
        expect(screen.getByText('Cargando libro...')).toBeInTheDocument()
        expect(screen.getByRole('status', { name: 'Cargando página' })).toBeInTheDocument()
        expect(screen.getByText('Actualizando...')).toBeInTheDocument()
        expect(screen.getByRole('status', { name: 'Cargando...' }).querySelectorAll('.tarjeta')).toHaveLength(2)
    })

    test('MensajeError muestra el error y "Reintentar" solo si se puede reintentar', async () => {
        const onReintentar = jest.fn()
        const { rerender } = render(<MensajeError error={serializarError(new ErrorApi('red', 'Sin red'))} onReintentar={onReintentar}><a href="/">Volver</a></MensajeError>)
        const alerta = screen.getByRole('alert')
        expect(alerta).toHaveTextContent('Sin conexión con el servidor')
        expect(alerta).toHaveTextContent('Sin red')
        expect(screen.getByRole('link', { name: 'Volver' })).toBeInTheDocument()
        await userEvent.click(screen.getByRole('button', { name: 'Reintentar' }))
        expect(onReintentar).toHaveBeenCalled()

        rerender(<MensajeError error={serializarError(new ErrorApi('noEncontrado', 'No existe'))} onReintentar={onReintentar} />)
        expect(screen.queryByRole('button', { name: 'Reintentar' })).not.toBeInTheDocument()
    })

    test('RutaNavegacion con y sin página actual', () => {
        renderizar(<><RutaNavegacion enlace="/libros" texto="Libros" actual="Rayuela" /><RutaNavegacion enlace="/usuarios" texto="Usuarios" /></>)
        const [conActual, sinActual] = screen.getAllByRole('navigation', { name: 'Ruta de navegación' })
        expect(conActual).toHaveTextContent('Libros / Rayuela')
        expect(sinActual).toHaveTextContent(/^Usuarios$/)
    })
})
