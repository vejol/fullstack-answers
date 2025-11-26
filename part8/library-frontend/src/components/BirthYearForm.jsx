import { useMutation } from '@apollo/client/react'
import { useState } from 'react'
import { ALL_AUTHORS, EDIT_AUTHOR } from '../queries'

const BirthYearForm = ({ authors }) => {
  const [born, setBorn] = useState('')
  const [editAuthor] = useMutation(EDIT_AUTHOR, {
    refetchQueries: [{ query: ALL_AUTHORS }],
  })

  const handleSubmit = (event) => {
    event.preventDefault()
    editAuthor({
      variables: { name: event.target.name.value, setBornTo: parseInt(born) },
    })
    setBorn('')
  }

  return (
    <div>
      <h3>Set birthyear</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            name
            <select name="name">
              {authors.map((author) => (
                <option key={author.id}>{author.name}</option>
              ))}
            </select>
          </label>
        </div>
        <div>
          <label>
            born
            <input value={born} onChange={(e) => setBorn(e.target.value)} />
          </label>
        </div>
        <button type="submit">update author</button>
      </form>
    </div>
  )
}
export default BirthYearForm
