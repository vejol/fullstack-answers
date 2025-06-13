import { render, screen } from '@testing-library/react'
import Blog from './Blog'
import { expect } from 'vitest'

test('renders title but no likes nor url', async () => {
  const blog = {
    title: 'Canonical string reduction',
    author: 'Edsger W. Dijkstra',
    url: 'http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html',
    likes: 12,
    important: true
  }

  render(<Blog blog={blog} />)

  screen.getByText('Canonical string reduction', { exact: false })

  const likesElement = screen.queryByText('likes 12', { exact: false })
  expect(likesElement).toBeNull()

  const urlElement = screen.queryByText(blog.url, { exact: false })
  expect(urlElement).toBeNull()
})
