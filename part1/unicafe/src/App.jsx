import { useState } from 'react'

const App = () => {
  // tallenna napit omaan tilaansa
  const [good, setGood] = useState(0)
  const [neutral, setNeutral] = useState(0)
  const [bad, setBad] = useState(0)

  const all = () => good + neutral + bad
  const average = () => (good - bad) / all()
  const positive = () => good / all()

  return (
    <div>
      <h1>give feedback</h1>
      <button onClick={() => setGood(good + 1)}>good</button>
      <button onClick={() => setNeutral(neutral + 1)}>neutral</button>
      <button onClick={() => setBad(bad + 1)}>bad</button>
      <h1>statistics</h1>
      <span>good {good}</span>
      <br />
      <span>neutral {neutral}</span>
      <br />
      <span>bad {bad}</span>
      <br />
      <span>all {all()}</span>
      <br />
      <span>average {average()}</span>
      <br />
      <span>positive {positive()}</span>
    </div>
  )
}

export default App
