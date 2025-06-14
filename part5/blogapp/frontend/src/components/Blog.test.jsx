import { render, screen } from '@testing-library/react'
import { describe, expect, test, vi } from 'vitest'
import userEvent from '@testing-library/user-event'
import Blog from './Blog'

describe('Blog', () => {
  const currentUser = {
    username: 'totester',
    name: 'Tommy Tester',
    id: '6836bfea4b580b29430b00b7'
  }

  const blog = {
    title: 'Canonical string reduction',
    author: 'Edsger W. Dijkstra',
    url: 'http://www.cs.utexas.edu/~EWD/transcriptions/EWD08xx/EWD808.html',
    likes: 12,
    important: true,
    user: currentUser
  }

  test('renders title but no likes nor url by default', () => {
    render(<Blog blog={blog} />)

    screen.getByText('Canonical string reduction', { exact: false })

    const likesElement = screen.queryByText('likes 12', { exact: false })
    expect(likesElement).toBeNull()

    const urlElement = screen.queryByText(blog.url, { exact: false })
    expect(urlElement).toBeNull()
  })

  test('renders also url, likes and user when show button is pressed', async () => {
    render(<Blog blog={blog} currentUser={currentUser} />)

    const user = userEvent.setup()
    const button = screen.getByText('show')
    await user.click(button)

    screen.getByText('likes 12', { exact: false })
    screen.getByText(blog.url, { exact: false })
    screen.getByText(blog.user.name, { exact: false })
  })

  test('when like button is pressed twice, event handler is called twice', async () => {
    const mockHandler = vi.fn()
    render(<Blog blog={blog} currentUser={currentUser} addLike={mockHandler} />)

    const user = userEvent.setup()
    const showButton = screen.getByText('show')
    await user.click(showButton)

    const likeButton = screen.getByText('like')
    await user.click(likeButton)
    await user.click(likeButton)

    expect(mockHandler.mock.calls).toHaveLength(2)
  })
})
