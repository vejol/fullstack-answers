const jwt = require('jsonwebtoken')
const { GraphQLError } = require('graphql')

const Author = require('./models/author')
const Book = require('./models/book')
const User = require('./models/user')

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
    me: (root, args, context) => context.currentUser,
  },
  Author: {
    bookCount: async (author) => Book.countDocuments({ author: author._id }),
  },
  Mutation: {
    addBook: async (root, args, context) => {
      if (!context.currentUser) {
        throw new GraphQLError('not authenticated', {
          extensions: {
            code: 'BAD_USER_INPUT',
          },
        })
      }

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
    createUser: async (root, args) => {
      try {
        return await User.create({ ...args })
      } catch (error) {
        throw new GraphQLError(`Creating the user failed. Error: ${error}`, {
          extensions: {
            code: 'BAD_USER_INPUT',
          },
        })
      }
    },
    editAuthor: async (root, args, context) => {
      if (!context.currentUser) {
        throw new GraphQLError('not authenticated', {
          extensions: {
            code: 'BAD_USER_INPUT',
          },
        })
      }

      const author = await Author.findOne({ name: args.name })
      if (!author) {
        return null
      }
      author.born = args.setBornTo
      return author.save()
    },
    login: async (root, args) => {
      const user = await User.findOne({ username: args.username })

      if (!user || args.password !== 'secret') {
        throw new GraphQLError('wrong credentials', {
          extensions: {
            code: 'BAD_USER_INPUT',
          },
        })
      }

      const userForToken = {
        username: user.username,
        id: user._id,
      }

      return { value: jwt.sign(userForToken, process.env.JWT_SECRET) }
    },
  },
}

module.exports = resolvers
