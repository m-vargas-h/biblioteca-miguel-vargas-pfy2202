import { screen } from '@testing-library/react'
import NoEncontrada from '../../../components/pages/NoEncontrada'
import { renderizar } from '../../../test-utils/renderizar'

describe('Página NoEncontrada', () => {
    test('informa que la ruta no existe y enlaza al inicio', () => {
        renderizar(<NoEncontrada />)
        expect(screen.getByRole('heading', { name: 'Página no encontrada' })).toBeInTheDocument()
        expect(screen.getByRole('link', { name: 'Volver al inicio' })).toHaveAttribute('href', '/')
    })
})
