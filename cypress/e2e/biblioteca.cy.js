// Pruebas E2E de Lecturas para Todos: recorren la aplicación real en el navegador como lo haría un usuario.
// Las APIs REST (géneros y libros) y GraphQL (usuarios y préstamos) las responde MSW en el navegador,
// con los mismos handlers que usa Jest (src/mocks/handlers.js). cy.simularRespuesta permite forzar errores.
// Cada prueba revisa una sola funcionalidad: si una falla, el resultado indica exactamente cuál.

const RAYUELA = '978-956-12-0003-6'
const CIEN_ANIOS = '978-956-12-0001-2'

const filtroGenero = () => cy.get('[aria-label="Filtrar por género"]')
const tarjetaLibro = (titulo) => cy.contains('[data-testid="tarjeta-libro"]', titulo)

describe('Lecturas para Todos - Pruebas E2E con MSW', () => {
  beforeEach(() => {
    // El estado de los préstamos (vigente / atrasado) depende de la fecha de hoy: se fija el 17 de
    // diciembre de 2026. Solo se reemplaza Date; los temporizadores siguen funcionando normalmente.
    cy.clock(new Date(2026, 11, 17, 12).getTime(), ['Date'])
  })

  describe('Inicio', () => {
    it('muestra el menú y los géneros obtenidos de la API REST con su cantidad de libros', () => {
      cy.visit('/')

      cy.contains('header a', 'Lecturas para Todos').should('be.visible')
      cy.get('header nav').within(() => {
        cy.contains('a', 'Inicio').should('have.attr', 'aria-current', 'page')
        cy.contains('a', 'Libros').should('be.visible')
        cy.contains('a', 'Usuarios').should('be.visible')
      })
      cy.contains('h2', 'Préstamos y disponibilidad en un solo lugar').should('be.visible')

      // Géneros desde GET /api/generos
      cy.contains('h3', 'Géneros').parent().find('ul li').should('have.length', 5)
      cy.contains('a', 'Novela (12 libros)').should('be.visible')
      cy.contains('a', 'Infantil (5 libros)').should('be.visible')
    })

    it('al elegir un género abre el catálogo ya filtrado', () => {
      cy.visit('/')
      cy.contains('a', 'Novela (12 libros)').click()

      cy.location('pathname').should('match', /\/libros$/)
      filtroGenero().contains('button', 'Novela').should('have.attr', 'aria-pressed', 'true')
      cy.porTestId('seccion-genero').should('have.length', 1)
      cy.porTestId('tarjeta-libro').should('have.length', 10)
    })
  })

  describe('Filtrado por género', () => {
    it('sin filtro muestra los 5 géneros con un máximo de 10 libros cada uno', () => {
      cy.visit('/')
      cy.get('header nav').contains('Libros').click()

      cy.porTestId('seccion-genero').should('have.length', 5)
      cy.porTestId('tarjeta-libro').should('have.length', 36)
      // Novela tiene 12 libros y se muestran 10
      cy.contains('[data-testid="seccion-genero"]', 'Novela').should('contain', '(10 de 12)')
        .and('contain', 'Se muestran los primeros 10 libros del género.')
        .find('[data-testid="tarjeta-libro"]').should('have.length', 10)
    })

    it('al elegir un género muestra solo sus libros (GET /api/libros?genero=)', () => {
      cy.visit('/libros')
      filtroGenero().contains('button', 'Fantasía').click()

      filtroGenero().contains('button', 'Fantasía').should('have.attr', 'aria-pressed', 'true')
      cy.porTestId('seccion-genero').should('have.length', 1).and('contain', 'Fantasía').and('contain', '(8 de 8)')
      cy.porTestId('tarjeta-libro').should('have.length', 8)
      cy.contains('Se muestran los primeros 10').should('not.exist')
    })

    it('"Todos" vuelve a mostrar el catálogo completo', () => {
      cy.visit('/libros')
      filtroGenero().contains('button', 'Misterio').click()
      cy.porTestId('tarjeta-libro').should('have.length', 6)

      filtroGenero().contains('button', 'Todos').click()
      filtroGenero().contains('button', 'Todos').should('have.attr', 'aria-pressed', 'true')
      cy.porTestId('seccion-genero').should('have.length', 5)
      cy.porTestId('tarjeta-libro').should('have.length', 36)
    })

    it('"Ver solo" aplica el filtro desde la sección de un género', () => {
      cy.visit('/libros')
      cy.contains('button', 'Ver solo Infantil').click()

      filtroGenero().contains('button', 'Infantil').should('have.attr', 'aria-pressed', 'true')
      cy.porTestId('tarjeta-libro').should('have.length', 5)
      cy.contains('button', /^Ver solo/).should('not.exist')
    })

    it('conserva el género elegido en Redux al entrar al detalle de un libro y volver', () => {
      cy.visit('/libros')
      filtroGenero().contains('button', 'Misterio').click()
      cy.porTestId('tarjeta-libro').should('have.length', 6)

      tarjetaLibro('El halcón maltés').contains('a', 'El halcón maltés').click()
      cy.porTestId('detalle-libro').should('contain', 'El halcón maltés')
      cy.contains('a', 'Volver a libros').click()

      filtroGenero().contains('button', 'Misterio').should('have.attr', 'aria-pressed', 'true')
      cy.porTestId('tarjeta-libro').should('have.length', 6)
    })

    it('conserva el género elegido en Redux al pasar por otra sección del menú', () => {
      cy.visit('/libros')
      filtroGenero().contains('button', 'Ciencia ficción').click()
      cy.porTestId('tarjeta-libro').should('have.length', 7)

      cy.get('header nav').contains('Usuarios').click()
      cy.porTestId('tarjeta-usuario').should('have.length', 10)
      cy.get('header nav').contains('Libros').click()

      filtroGenero().contains('button', 'Ciencia ficción').should('have.attr', 'aria-pressed', 'true')
      cy.porTestId('tarjeta-libro').should('have.length', 7)
    })
  })

  describe('Copias y préstamos en el catálogo', () => {
    it('cada libro muestra título, autor, ISBN y sus copias prestadas y disponibles', () => {
      cy.visit('/libros')

      tarjetaLibro('Cien años de soledad').within(() => {
        cy.contains('Gabriel García Márquez · 1967').should('be.visible')
        cy.contains(`ISBN ${CIEN_ANIOS}`).should('be.visible')
        cy.contains('1 de 4 disponibles').should('be.visible')
        cy.contains('3 prestadas').should('be.visible')
      })
    })

    it('cada libro muestra los usuarios que tienen copias prestadas (GraphQL)', () => {
      cy.visit('/libros')

      // Usuarios de la consulta GraphQL ObtenerPrestamosActivos
      tarjetaLibro('Cien años de soledad').within(() => {
        cy.contains('Prestado a:').should('be.visible')
        cy.contains('a', 'Camila Rojas').should('have.attr', 'href').and('include', '/usuarios/u01')
        cy.contains('a', 'Matías González').should('be.visible')
        cy.contains('a', 'Florencia Torres').should('be.visible')
        // Camila debía devolverlo el 16 de diciembre
        cy.contains('li', 'Camila Rojas').should('contain', 'Atrasado')
        cy.contains('li', 'Matías González').should('contain', 'Vigente')
      })
    })

    it('indica cuando un libro no tiene copias disponibles o no tiene préstamos', () => {
      cy.visit('/libros')

      tarjetaLibro('Rayuela').should('contain', 'Sin copias disponibles').and('contain', '2 prestadas')
      tarjetaLibro('Ficciones').should('contain', '2 de 2 disponibles').and('contain', 'Sin préstamos activos.')
    })
  })

  describe('Detalle de un libro', () => {
    it('muestra los datos y copias del libro obtenidos por REST', () => {
      cy.visit('/libros')
      tarjetaLibro('Cien años de soledad').contains('a', 'Ver detalle').click()

      // GET /api/libros/:isbn
      cy.location('pathname').should('include', `/libros/${CIEN_ANIOS}`)
      cy.get('nav[aria-label="Ruta de navegación"]').should('contain', 'Libros / Cien años de soledad')
      cy.porTestId('detalle-libro').within(() => {
        cy.contains('h2', 'Cien años de soledad').should('be.visible')
        cy.contains('Gabriel García Márquez · 1967').should('be.visible')
        cy.contains(CIEN_ANIOS).should('be.visible')
        cy.contains('Novela').should('be.visible')
        cy.contains('1 de 4 disponibles').should('be.visible')
      })
    })

    it('lista los usuarios con copias prestadas y sus fechas (GraphQL)', () => {
      cy.abrirLibro(CIEN_ANIOS)

      // Consulta GraphQL ObtenerPrestamosLibro
      cy.get('table[aria-label="Usuarios con copias prestadas"] tbody tr').should('have.length', 3)
      cy.get('table[aria-label="Usuarios con copias prestadas"] tbody tr').first().within(() => {
        cy.contains('Camila Rojas').should('be.visible')
        cy.contains('camila.rojas@correo.cl').should('be.visible')
        cy.contains('2 dic 2026').should('be.visible')
        cy.contains('16 dic 2026').should('be.visible')
        cy.contains('Atrasado').should('be.visible')
      })
    })

    it('desde un préstamo navega al detalle del usuario', () => {
      cy.abrirLibro(CIEN_ANIOS)
      cy.contains('table a', 'Matías González').click()

      cy.location('pathname').should('include', '/usuarios/u02')
      cy.porTestId('detalle-usuario').should('contain', 'Matías González').and('contain', 'matias.gonzalez@correo.cl')
    })

    it('indica cuando todas las copias de un libro están disponibles', () => {
      cy.abrirLibro('978-956-12-0002-9')

      cy.porTestId('detalle-libro').should('contain', '3 de 3 disponibles')
      cy.contains('Todas las copias de este libro están disponibles.').should('be.visible')
      cy.get('table').should('not.exist')
    })
  })

  describe('Usuarios', () => {
    it('lista los usuarios con los libros que pidieron y sus fechas de préstamo y devolución', () => {
      cy.visit('/')
      cy.get('header nav').contains('Usuarios').click()

      // Consulta GraphQL ObtenerUsuarios
      cy.porTestId('tarjeta-usuario').should('have.length', 10)
      cy.contains('[data-testid="tarjeta-usuario"]', 'Camila Rojas').within(() => {
        cy.contains('camila.rojas@correo.cl').should('be.visible')
        cy.contains('a', 'El Hobbit').should('be.visible')
        cy.contains('J. R. R. Tolkien · ISBN 978-956-12-0013-5').should('be.visible')
        cy.contains('Préstamo: 5 dic 2026 · Devolución: 19 dic 2026').should('be.visible')
        cy.contains('li', 'Fahrenheit 451').should('contain', 'Devuelto')
      })
    })

    it('el detalle de un usuario muestra el resumen y la tabla con todos sus préstamos', () => {
      cy.visit('/usuarios')
      cy.contains('[data-testid="tarjeta-usuario"]', 'Camila Rojas').contains('a', 'Ver detalle').click()

      // Consulta GraphQL ObtenerUsuario
      cy.location('pathname').should('include', '/usuarios/u01')
      cy.get('nav[aria-label="Ruta de navegación"]').should('contain', 'Usuarios / Camila Rojas')
      cy.contains('dt', 'En préstamo').prev().should('have.text', '2')
      cy.contains('dt', 'Atrasados').prev().should('have.text', '1')
      cy.contains('dt', 'Devueltos').prev().should('have.text', '1')
      cy.get('table[aria-label="Libros solicitados por el usuario"] tbody tr').should('have.length', 3)
      cy.contains('tbody tr', 'El Hobbit').should('contain', 'Vigente')
      cy.contains('tbody tr', 'Cien años de soledad').should('contain', 'Atrasado')
      cy.contains('tbody tr', 'Fahrenheit 451').should('contain', 'Devuelto')
    })

    it('desde un préstamo del usuario navega al detalle del libro', () => {
      cy.visit('/usuarios/u01')
      cy.contains('table a', 'El Hobbit').click()

      cy.location('pathname').should('include', '/libros/978-956-12-0013-5')
      cy.porTestId('detalle-libro').should('contain', 'El Hobbit').and('contain', '2 de 4 disponibles')
    })
  })

  describe('Errores del backend', () => {
    it('muestra un error cuando la API REST responde 500 y se recupera al reintentar', () => {
      cy.visit('/')
      cy.contains('a', 'Novela (12 libros)').should('be.visible')

      // La próxima petición a /api/libros responde con error 500 (luego vuelve a la respuesta normal)
      cy.simularRespuesta(({ http, HttpResponse }) =>
        http.get('/api/libros', () => HttpResponse.json({ mensaje: 'Falla' }, { status: 500 }), { once: true }))
      cy.get('header nav').contains('Libros').click()

      cy.get('[role="alert"]')
        .should('contain', 'El servidor tuvo un problema')
        .and('contain', 'Error 500: el servidor no pudo procesar la solicitud.')
      cy.porTestId('tarjeta-libro').should('not.exist')

      cy.get('[role="alert"]').contains('button', 'Reintentar').click()
      cy.get('[role="alert"]').should('not.exist')
      cy.porTestId('tarjeta-libro').should('have.length', 36)
    })

    it('si falla la consulta GraphQL de préstamos muestra los libros con un aviso y permite reintentar', () => {
      cy.visit('/')
      cy.contains('a', 'Novela (12 libros)').should('be.visible')

      cy.simularRespuesta(({ graphql, HttpResponse }) =>
        graphql.query('ObtenerPrestamosActivos', () => HttpResponse.error(), { once: true }))
      cy.get('header nav').contains('Libros').click()

      // Los libros llegan por REST aunque falle GraphQL
      cy.porTestId('tarjeta-libro').should('have.length', 36)
      cy.get('[role="alert"]')
        .should('contain', 'Sin conexión con el servidor')
        .and('contain', 'No se pudo obtener qué usuarios tienen las copias prestadas.')
      tarjetaLibro('Cien años de soledad').should('not.contain', 'Prestado a:')

      cy.get('[role="alert"]').contains('button', 'Reintentar').click()
      cy.get('[role="alert"]').should('not.exist')
      tarjetaLibro('Cien años de soledad').should('contain', 'Camila Rojas')
    })
  })

  describe('Recursos inexistentes', () => {
    it('un libro inexistente muestra el error 404 sin "Reintentar" y permite volver al catálogo', () => {
      cy.visit('/libros/000-0-00-000000-0')

      cy.get('[role="alert"]')
        .should('contain', 'No encontramos lo que buscas')
        .and('contain', 'El libro con ISBN "000-0-00-000000-0" no existe')
      cy.get('[role="alert"]').contains('button', 'Reintentar').should('not.exist')
      cy.get('[role="alert"]').contains('a', 'Volver a libros').click()
      cy.porTestId('tarjeta-libro').should('have.length.greaterThan', 0)
    })

    it('un usuario inexistente muestra el error NOT_FOUND de GraphQL y permite volver al listado', () => {
      cy.visit('/usuarios/u99')

      cy.get('[role="alert"]')
        .should('contain', 'No encontramos lo que buscas')
        .and('contain', 'El usuario "u99" no existe')
      cy.get('[role="alert"]').contains('a', 'Volver a usuarios').click()
      cy.porTestId('tarjeta-usuario').should('have.length', 10)
    })

    it('una ruta que no existe muestra la página no encontrada', () => {
      cy.visit('/estanteria/secreta')

      cy.contains('h2', 'Página no encontrada').should('be.visible')
      cy.contains('a', 'Volver al inicio').click()
      cy.contains('h2', 'Préstamos y disponibilidad en un solo lugar').should('be.visible')
    })
  })

  describe('Diseño responsivo', () => {
    it('en un celular la tabla de préstamos se desplaza horizontalmente', () => {
      cy.viewport('iphone-x')
      cy.abrirLibro(RAYUELA)

      cy.get('header nav').should('be.visible')
      cy.porTestId('detalle-libro').should('contain', 'Sin copias disponibles')
      cy.get('table[aria-label="Usuarios con copias prestadas"]').parent().should('have.css', 'overflow-x', 'auto')
      cy.get('table[aria-label="Usuarios con copias prestadas"] tbody tr').should('have.length', 2)
    })
  })
})
