const cors = require('cors')
const express = require('express')
const morgan = require('morgan')
const app = express()

let persons = [
  {
    id: '1',
    name: 'Arto Hellas',
    number: '040-123456',
  },
  {
    id: '2',
    name: 'Ada Lovelace',
    number: '39-44-5323523',
  },
  {
    id: '3',
    name: 'Dan Abramov',
    number: '12-43-234345',
  },
  {
    id: '4',
    name: 'Mary Poppendieck',
    number: '39-23-6423122',
  },
]

morgan.token('body', (req) => JSON.stringify(req.body))

app.use(
  morgan(':method :url :status :res[content-length] - :response-time ms :body')
)
app.use(express.static('dist'))
app.use(express.json())
app.use(cors())

app.get('/info', (request, response) => {
  const currentTime = new Date().toString()
  const html = `
    <p>Phonebook has info for ${persons.length} people</p>
    <p>${currentTime}</p>
    `
  response.writeHead(200, { 'Content-Type': 'text/html' })
  response.end(html)
})

app.get('/api/persons', (request, response) => {
  response.json(persons)
})

app.get('/api/persons/:id', (request, response) => {
  const id = request.params.id
  const person = persons.find((p) => p.id === id)

  if (!person) {
    return response.status(404).end()
  }

  response.json(person)
})

app.post('/api/persons', (request, response) => {
  const name = request.body.name
  const number = request.body.number

  if (!name || !number) {
    return response.status(400).json({ error: 'name or number is missing' })
  }

  const personExists = persons.find(
    (p) => p.name.toLowerCase() === name.toLowerCase()
  )

  if (personExists) {
    return response.status(400).json({ error: `name must be unique` })
  }

  const person = {
    id: Math.floor(Math.random() * 1000000),
    name,
    number,
  }

  persons = persons.concat(person)
  response.json(person)
})

app.delete('/api/persons/:id', (request, response) => {
  const id = request.params.id
  persons = persons.filter((p) => p.id !== id)

  response.status(204).end()
})

const PORT = 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
