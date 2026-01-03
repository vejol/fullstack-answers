const DataLoader = require('dataloader')
const Book = require('../models/book')

const createBookCountByAuthorLoader = () =>
  new DataLoader(async (authorIds) => {
    const rows = await Book.aggregate([
      { $match: { author: { $in: authorIds } } },
      { $group: { _id: '$author', count: { $sum: 1 } } },
    ])

    return authorIds.map((id) => {
      const row = rows.find((r) => String(r._id) === String(id))
      return row ? row.count : 0
    })
  })

module.exports = { createBookCountByAuthorLoader }
