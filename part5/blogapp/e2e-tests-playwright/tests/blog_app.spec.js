const { test, expect, beforeEach, describe } = require('@playwright/test')
const { createBlog, likeTimes, loginWith } = require('./helper')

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

describe('Blog app', () => {
  beforeEach(async ({ page, request }) => {
    await request.post('/api/testing/reset')
    await request.post('/api/users', {
      data: {
        name: 'Matti Luukkainen',
        username: 'mluukkai',
        password: 'salainen'
      }
    })

    await page.goto('/')
  })

  test('Login form is shown', async ({ page }) => {
    const locator = page.getByText('Log in to application')
    await expect(locator).toBeVisible()
  })

  describe('Login', () => {
    test('succeeds with correct credentials', async ({ page }) => {
      await loginWith(page, 'mluukkai', 'salainen')

      await expect(page.getByText('Matti Luukkainen logged in')).toBeVisible()
    })

    test('fails with wrong credentials', async ({ page }) => {
      await loginWith(page, 'mluukkai', 'wrong')

      const errorDiv = page.getByText('wrong username or password')
      await expect(errorDiv).toBeVisible()
      await expect(errorDiv).toHaveCSS('color', 'rgb(255, 0, 0)')

      await expect(
        page.getByText('Matti Luukkainen logged in')
      ).not.toBeVisible()
    })
  })

  describe('When logged in', () => {
    beforeEach(async ({ page }) => {
      await loginWith(page, 'mluukkai', 'salainen')
    })

    test('a new blog can be created', async ({ page }) => {
      await createBlog(page, blog1)
      await expect(
        page.getByText(`${blog1.title} ${blog1.author}`)
      ).toBeVisible()
    })

    describe('and multiple blogs has been added', () => {
      beforeEach(async ({ page }) => {
        await createBlog(page, blog1)
        await createBlog(page, blog2)
        await createBlog(page, blog3)
      })

      test('a blog can be liked', async ({ page }) => {
        await page
          .getByText(`${blog1.title} ${blog1.author}`)
          .getByRole('button', { name: 'show' })
          .click()

        await page
          .getByText(`${blog1.title} ${blog1.author}`)
          .getByRole('button', { name: 'like' })
          .click()

        await expect(
          page.getByText(`${blog1.title} ${blog1.author}`).getByText('likes 1')
        ).toBeVisible()
      })

      test('a blog can be deleted by its creator', async ({ page }) => {
        page.on('dialog', async dialog => {
          await dialog.accept()
        })

        await page
          .getByText(`${blog1.title} ${blog1.author}`)
          .getByRole('button', { name: 'show' })
          .click()

        await page
          .getByText(`${blog1.title} ${blog1.author}`)
          .getByRole('button', { name: 'remove' })
          .click()

        await expect(
          page.getByText(`${blog1.title} ${blog1.author}`)
        ).not.toBeVisible()
      })

      test('the remove button is visible only to the creator', async ({
        page,
        request
      }) => {
        await request.post('/api/users', {
          data: {
            name: 'Matti Meikäläinen',
            username: 'mmeikala',
            password: 'topsecret'
          }
        })

        await page.getByRole('button', { name: 'logout' }).click()

        await loginWith(page, 'mmeikala', 'topsecret')

        await page
          .getByText(`${blog1.title} ${blog1.author}`)
          .getByRole('button', { name: 'show' })
          .click()

        await expect(
          page.getByRole('button', { name: 'remove' })
        ).not.toBeVisible()
      })

      test('blogs are ordered by the number of likes', async ({ page }) => {
        await page
          .getByText(`${blog1.title} ${blog1.author}`)
          .getByRole('button', { name: 'show' })
          .click()

        await page
          .getByText(`${blog2.title} ${blog2.author}`)
          .getByRole('button', { name: 'show' })
          .click()

        await page
          .getByText(`${blog3.title} ${blog3.author}`)
          .getByRole('button', { name: 'show' })
          .click()

        const button2 = page
          .getByText(`${blog2.title} ${blog2.author}`)
          .getByRole('button', { name: 'like' })

        const button3 = page
          .getByText(`${blog3.title} ${blog3.author}`)
          .getByRole('button', { name: 'like' })

        await likeTimes(page, button2, 2)
        await likeTimes(page, button3, 3)

        const blogDivs = await page.locator('div.blog').all()

        await expect(blogDivs[0]).toContainText(blog3.title)
        await expect(blogDivs[1]).toContainText(blog2.title)
        await expect(blogDivs[2]).toContainText(blog1.title)
      })
    })
  })
})
