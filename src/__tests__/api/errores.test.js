import { ErrorApi, TIPOS_ERROR, errorDesdeRespuesta, serializarError } from '../../api/errores'

describe('ErrorApi', () => {
    test('expone título y sugerencia según su tipo', () => {
        const error = new ErrorApi('servidor', 'Falla', 500)
        expect(error).toBeInstanceOf(Error)
        expect(error.name).toBe('ErrorApi')
        expect(error.titulo).toBe(TIPOS_ERROR.servidor.titulo)
        expect(error.sugerencia).toBe(TIPOS_ERROR.servidor.sugerencia)
        expect(error.status).toBe(500)
    })

    test('solo un recurso inexistente no se puede reintentar', () => {
        expect(new ErrorApi('noEncontrado', 'x').reintentable).toBe(false)
        expect(new ErrorApi('red', 'x').reintentable).toBe(true)
    })
})

describe('errorDesdeRespuesta', () => {
    test('404 usa el mensaje del servidor o uno por defecto', () => {
        expect(errorDesdeRespuesta(404, { mensaje: 'No está' })).toMatchObject({ tipo: 'noEncontrado', message: 'No está' })
        expect(errorDesdeRespuesta(404, null)).toMatchObject({ message: 'El recurso solicitado no existe.' })
    })

    test('5xx es error del servidor y otros estados quedan como desconocidos', () => {
        expect(errorDesdeRespuesta(503, null)).toMatchObject({ tipo: 'servidor', status: 503 })
        expect(errorDesdeRespuesta(400, { mensaje: 'Parámetro inválido' })).toMatchObject({
            tipo: 'desconocido',
            message: 'Error 400: Parámetro inválido',
        })
        expect(errorDesdeRespuesta(401, null)).toMatchObject({ message: 'Error 401: la solicitud no pudo completarse.' })
    })
})

describe('serializarError', () => {
    test('convierte un ErrorApi en un objeto plano para guardarlo en Redux', () => {
        const plano = serializarError(new ErrorApi('noEncontrado', 'No existe', 404))
        expect(plano).toEqual({
            tipo: 'noEncontrado',
            message: 'No existe',
            status: 404,
            titulo: TIPOS_ERROR.noEncontrado.titulo,
            sugerencia: TIPOS_ERROR.noEncontrado.sugerencia,
            reintentable: false,
        })
        expect(plano).not.toBeInstanceOf(Error)
    })

    test('cualquier otro error queda como desconocido', () => {
        expect(serializarError(new Error('Algo raro'))).toMatchObject({ tipo: 'desconocido', message: 'Algo raro', reintentable: true })
        expect(serializarError(undefined)).toMatchObject({ tipo: 'desconocido', message: 'Ocurrió un error inesperado.' })
    })
})
