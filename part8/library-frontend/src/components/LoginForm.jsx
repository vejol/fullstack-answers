import { useMutation } from '@apollo/client/react'
import { useState } from 'react'

import { LOGIN } from '../queries'

const LoginForm = (props) => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const [login] = useMutation(LOGIN, {
    onCompleted: (data) => {
      const token = data.login.value
      props.setToken(token)
      localStorage.setItem('library-user-token', token)
    },
  })

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      await login({ variables: { username, password } })
      props.setPage('authors')
    } catch (error) {
      setErrorMessage(`Login failed: ${error.message}`)
      setTimeout(() => {
        setErrorMessage('')
      }, 5000)
    }

    setUsername('')
    setPassword('')
  }

  if (!props.show) {
    return null
  }

  return (
    <div>
      {errorMessage && <div style={{ color: 'red' }}>{errorMessage}</div>}
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            username
            <input
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />
          </label>
        </div>

        <div>
          <label>
            password
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
        </div>

        <button type="submit">login</button>
      </form>
    </div>
  )
}

export default LoginForm
