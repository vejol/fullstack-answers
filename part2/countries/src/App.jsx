import { useEffect, useState } from 'react'
import axios from 'axios'

const apiUrl = 'https://studies.cs.helsinki.fi/restcountries/'

const Country = ({ country }) => {
  const languages = Object.values(country.languages)

  return (
    <>
      <h2>{country.name.common}</h2>
      <div>capital {country.capital}</div>
      <div>area {country.area}</div>
      <br />
      <strong>languages:</strong>
      <ul>
        {languages.map((language) => (
          <li key={language}>{language}</li>
        ))}
      </ul>
      <img src={country.flags.png} alt={`Flag of ${country.name.common}`} />
    </>
  )
}

const App = () => {
  const [filter, setFilter] = useState('')
  const [countries, setCountries] = useState([])

  useEffect(() => {
    const url = `${apiUrl}/api/all`
    axios.get(url).then((response) => {
      setCountries(response.data)
    })
  }, [])

  const handleChange = (event) => {
    setFilter(event.target.value)
  }

  const result = () => {
    const matches = countries.filter((country) =>
      country.name.common.toLowerCase().includes(filter.toLocaleLowerCase())
    )

    if (matches.length > 10) {
      return <div>Too many matches, specify another filter</div>
    }

    if (matches.length > 1) {
      return matches.map((country) => (
        <div key={country.name.official}>
          {country.name.common}
          <button onClick={() => setFilter(country.name.common)}>show</button>
        </div>
      ))
    }

    if (matches.length === 1) {
      return <Country country={matches[0]} />
    }

    if (matches.length === 0) {
      return <div>no matches, try another search</div>
    }
  }

  return (
    <>
      <div>
        find countries{' '}
        <input type="text" value={filter} onChange={handleChange} />
      </div>
      {result()}
    </>
  )
}

export default App
