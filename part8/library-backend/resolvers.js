const { GraphQLError } = require('graphql')
const Author = require('./models/author')
const Book = require('./models/book')

const resolvers = {
  Query: {
    allAuthors: async () => Author.find({}),
    allBooks: async (root, args) => {
      const query = {}

      if (args.author) {
        const author = await Author.findOne({ name: args.author })
        if (!author) {
          return []
        }
        query.author = author._id
      }

      if (args.genre) {
        query.genres = args.genre
      }

      return Book.find(query).populate('author')
    },
    authorCount: async () => Author.collection.countDocuments(),
    bookCount: async () => Book.collection.countDocuments(),
  },
  Author: {
    bookCount: async (author) => Book.countDocuments({ author: author._id }),
  },
  Mutation: {
    addBook: async (root, args) => {
      let author = await Author.findOne({ name: args.author })

      if (!author) {
        try {
          author = await Author.create({ name: args.author })
        } catch (err) {
          throw new GraphQLError(err.message ?? 'Failed to create author', {
            extensions: {
              code: 'BAD_USER_INPUT',
            },
          })
        }
      }

      try {
        return await Book.create({ ...args, author })
      } catch (err) {
        throw new GraphQLError(err.message ?? 'Failed to create book', {
          extensions: {
            code: 'BAD_USER_INPUT',
          },
        })
      }
    },
    editAuthor: async (root, args) => {
      const author = await Author.findOne({ name: args.name })
      if (!author) {
        return null
      }
      author.born = args.setBornTo
      return author.save()
    },
  },
}

module.exports = resolvers
