const Author = require('./models/author')
const Book = require('./models/book')

const resolvers = {
  Query: {
    allAuthors: async () => Author.find({}),
    allBooks: async (root, args) => {
      const books = await Book.find({})
      return books
        .filter((b) => !args.author || b.author === args.author)
        .filter((b) => !args.genre || b.genres.includes(args.genre))
    },
    authorCount: async () => Author.collection.countDocuments(),
    bookCount: async () => Book.collection.countDocuments(),
  },
  Author: {
    bookCount: ({ name }) => 0,
  },
  Mutation: {
    addBook: async (root, args) => {
      let author = await Author.findOne({ name: args.author })

      if (!author) {
        author = await Author.create({ name: args.author })
      }

      const book = await Book.create({ ...args, author })
      return book
    },
    editAuthor: (root, args) => {
      const author = authors.find((a) => a.name === args.name)
      if (!author) {
        return null
      }
      const updatedAuthor = { ...author, born: args.setBornTo }
      authors = authors.map((a) => (a.name === args.name ? updatedAuthor : a))
      return updatedAuthor
    },
  },
}

module.exports = resolvers
