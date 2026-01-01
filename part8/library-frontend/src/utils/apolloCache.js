import { ALL_AUTHORS, ALL_BOOKS } from '../queries'

export const addAuthorToCache = (cache, addedAuthor) => {
  cache.updateQuery({ query: ALL_AUTHORS }, (data) => {
    const authorExists = data.allAuthors.some((a) => a.id === addedAuthor.id)

    if (authorExists) {
      return data
    }

    return { allAuthors: data.allAuthors.concat(addedAuthor) }
  })
}

export const addBookToCache = (cache, addedBook) => {
  const update = (data) => {
    if (!data) {
      return data
    }

    const bookExists = data.allBooks.some((b) => b.id === addedBook.id)

    if (bookExists) {
      return data
    }

    return { allBooks: data.allBooks.concat(addedBook) }
  }

  cache.updateQuery({ query: ALL_BOOKS }, update)

  addedBook.genres.forEach((genre) => {
    cache.updateQuery({ query: ALL_BOOKS, variables: { genre } }, update)
  })
}
