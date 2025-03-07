require('dotenv').config()
const express = require('express')
const morgan = require('morgan')
const Person = require('./models/person')

const app = express()

let persons = []

morgan.token('body', (req) => JSON.stringify(req.body))

app.use(express.static('dist'))
app.use(express.json())
app.use(
  morgan(':method :url :status :res[content-length] - :response-time ms :body')
)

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
  Person.find({}).then((persons) => {
    response.json(persons)
  })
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

  const person = new Person({
    id: Math.floor(Math.random() * 1000000),
    name,
    number,
  })

  person.save().then((savedPerson) => {
    response.json(savedPerson)
  })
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
