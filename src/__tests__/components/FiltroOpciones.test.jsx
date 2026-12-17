import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import FiltroOpciones from '../../components/FiltroOpciones'

const opciones = [{ valor: 'todos', texto: 'Todos' }, { valor: 'novela', texto: 'Novela' }]

describe('FiltroOpciones', () => {
    test('marca la opción seleccionada y avisa la opción elegida', async () => {
        const onSeleccionar = jest.fn()
        render(<FiltroOpciones etiqueta="Filtrar por género" opciones={opciones} seleccionada="todos" onSeleccionar={onSeleccionar} />)

        expect(screen.getByRole('group', { name: 'Filtrar por género' })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Todos' })).toHaveAttribute('aria-pressed', 'true')
        expect(screen.getByRole('button', { name: 'Novela' })).toHaveAttribute('aria-pressed', 'false')

        await userEvent.click(screen.getByRole('button', { name: 'Novela' }))
        expect(onSeleccionar).toHaveBeenCalledWith('novela')
    })
})
