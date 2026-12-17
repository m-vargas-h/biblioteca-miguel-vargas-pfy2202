import { CombinedGraphQLErrors, ServerError, ServerParseError } from '@apollo/client'
import { errorDesdeGraphql } from '../../graphql/errores'

describe('errorDesdeGraphql', () => {
    test('un error NOT_FOUND del servidor GraphQL es noEncontrado', () => {
        const error = new CombinedGraphQLErrors({ errors: [{ message: 'No existe', extensions: { code: 'NOT_FOUND' } }] })
        expect(errorDesdeGraphql(error)).toMatchObject({ tipo: 'noEncontrado', message: 'No existe' })
    })

    test('otro error del arreglo "errors" queda como desconocido; sin errores usa un mensaje por defecto', () => {
        expect(errorDesdeGraphql(new CombinedGraphQLErrors({ errors: [{ message: 'Campo inválido' }] })))
            .toMatchObject({ tipo: 'desconocido', message: 'Campo inválido' })
        expect(errorDesdeGraphql(new CombinedGraphQLErrors({ errors: [] })))
            .toMatchObject({ tipo: 'desconocido', message: 'La consulta GraphQL no pudo completarse.' })
    })

    test('una respuesta HTTP con error se traduce según su estado', () => {
        const error = new ServerError('Falla', { response: new Response('', { status: 500 }), bodyText: '' })
        expect(errorDesdeGraphql(error)).toMatchObject({ tipo: 'servidor', status: 500 })
    })

    test('una respuesta 200 sin "data" ni "errors" es formato inválido', () => {
        const error = new ServerError('Sin datos', { response: new Response('{}', { status: 200 }), bodyText: '{}' })
        expect(errorDesdeGraphql(error)).toMatchObject({ tipo: 'formatoInvalido', status: 200 })
    })

    test('una respuesta que no es JSON es formato inválido', () => {
        const error = new ServerParseError(new SyntaxError('Unexpected token <'), {
            response: new Response('<html>', { status: 200 }),
            bodyText: '<html>',
        })
        expect(errorDesdeGraphql(error)).toMatchObject({ tipo: 'formatoInvalido', message: 'La respuesta del servidor no es un JSON válido.' })
    })

    test('tiempo agotado, falla de red y errores desconocidos', () => {
        expect(errorDesdeGraphql(new DOMException('Tiempo agotado', 'TimeoutError'))).toMatchObject({ tipo: 'tiempoAgotado' })
        expect(errorDesdeGraphql(new TypeError('Failed to fetch'))).toMatchObject({ tipo: 'red' })
        expect(errorDesdeGraphql(new Error('Algo raro'))).toMatchObject({ tipo: 'desconocido', message: 'Algo raro' })
        expect(errorDesdeGraphql(undefined)).toMatchObject({ tipo: 'desconocido', message: 'Ocurrió un error inesperado.' })
    })
})
