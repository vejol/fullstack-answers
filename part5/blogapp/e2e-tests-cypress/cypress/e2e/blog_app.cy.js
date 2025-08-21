const blog1 = {
  title: 'React patterns',
  author: 'Michael Chan',
  url: 'https://reactpatterns.com/'
}
const blog2 = {
  title: 'Go To Statement Considered Harmful',
  author: 'Edsger W. Dijkstra',
  url: 'http://www.u.arizona.edu/~rubinson/copyright_violations/Go_To_Considered_Harmful.html'
}

const blog3 = {
  title: 'Canonical string reduction',
  author: 'Edsger W. Dijkstra',
  url: 'http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html'
}

describe('Blog app', function () {
  beforeEach(function () {
    cy.request('POST', '/api/testing/reset')
    cy.request('POST', '/api/users', {
      name: 'Matti Luukkainen',
      username: 'mluukkai',
      password: 'salainen'
    })
    cy.visit('')
  })

  it('Login form is shown', function () {
    cy.contains('Log in to application')
    cy.contains('Matti Luukkainen logged in').should('not.exist')
  })

  describe('Login', function () {
    it('succeeds with correct credentials', function () {
      cy.contains('label', 'username').type('mluukkai')
      cy.contains('label', 'password').type('salainen')
      cy.contains('button', 'login').click()

      cy.contains('Matti Luukkainen logged in')
    })

    it('fails with wrong credentials', function () {
      cy.contains('label', 'username').type('mluukkai')
      cy.contains('label', 'password').type('wrong')
      cy.contains('button', 'login').click()

      cy.contains('wrong username or password')
      cy.contains('Matti Luukkainen logged in').should('not.exist')
    })
  })

  describe('When logged in', function () {
    beforeEach(function () {
      cy.login({ username: 'mluukkai', password: 'salainen' })
    })

    it('A blog can be created', function () {
      cy.contains('button', 'create new blog').click()
      cy.contains('label', 'title').type(blog1.title)
      cy.contains('label', 'author').type(blog1.author)
      cy.contains('label', 'url').type(blog1.url)
      cy.get('form').contains('button', 'create').click()

      cy.contains(`${blog1.title} ${blog1.author}`)
    })

    describe('And a couple of blogs exist', function () {
      beforeEach(function () {
        cy.createBlog(blog1)
        cy.createBlog(blog2)
        cy.createBlog(blog3)
      })

      it('A blog can be liked', function () {
        cy.contains(blog1.title).as('blogDiv')
        cy.get('@blogDiv').contains('button', 'show').click()
        cy.get('@blogDiv').contains('button', 'like').click()

        cy.contains('likes 1')
      })

      it('Creator can delete a blog', function () {
        cy.contains(blog1.title).as('blogDiv')
        cy.get('@blogDiv').contains('button', 'show').click()
        cy.get('@blogDiv').contains('button', 'remove').click()

        cy.contains(`${blog1.title} ${blog1.author}`).should('not.exist')
      })

      it('A non creator can not delete a blog', function () {
        cy.request('POST', '/api/users', {
          name: 'Matti Meikäläinen',
          username: 'mmeikala',
          password: 'topsecret'
        })

        cy.contains('button', 'logout').click()
        cy.login({ username: 'mmeikala', password: 'topsecret' })
        cy.contains(blog1.title).as('blogDiv')
        cy.get('@blogDiv').contains('button', 'show').click()

        cy.get('@blogDiv').contains('button', 'remove').should('not.exist')
      })

      it.only('Blogs are ordered by the number of likes', function () {
        cy.contains(blog1.title).as('blog1Div')
        cy.contains(blog2.title).as('blog2Div')
        cy.contains(blog3.title).as('blog3Div')

        cy.get('@blog1Div').contains('button', 'show').click()
        cy.get('@blog2Div').contains('button', 'show').click()
        cy.get('@blog3Div').contains('button', 'show').click()

        cy.get('@blog1Div').contains('button', 'like').click()
        cy.get('@blog1Div').contains('likes 1')

        cy.get('@blog2Div').contains('button', 'like').click()
        cy.get('@blog2Div').contains('likes 1')
        cy.get('@blog2Div').contains('button', 'like').click()
        cy.get('@blog2Div').contains('likes 2')

        cy.get('@blog3Div').contains('button', 'like').click()
        cy.get('@blog3Div').contains('likes 1')
        cy.get('@blog3Div').contains('button', 'like').click()
        cy.get('@blog3Div').contains('likes 2')
        cy.get('@blog3Div').contains('button', 'like').click()
        cy.get('@blog3Div').contains('likes 3')

        cy.get('.blog').eq(0).should('contain', blog3.title)
        cy.get('.blog').eq(1).should('contain', blog2.title)
        cy.get('.blog').eq(2).should('contain', blog1.title)
      })
    })
  })
})
