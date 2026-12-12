import { useState, useEffect } from 'react'

function App() {
  const [health, setHealth] = useState('loading...')
  const [questions, setQuestions] = useState([])
  const [name, setName] = useState('')
  const [score, setScore] = useState(0)
  const [message, setMessage] = useState('')
  const [results, setResults] = useState([])
  const API_BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8080'

  useEffect(() => {
    fetch(`${API_BASE}/health`)
    .then((res) => res.json())
    .then((data) => setHealth(JSON.stringify(data)))
    .catch((err) => setHealth('Error: ' + err.message))

  fetch(`${API_BASE}/questions`)
  .then((res)=> res.json())
  .then((data) => setQuestions(data))
  .catch((err) => console.error(err))

  fetch(`${API_BASE}/results`)
  .then((res) => res.json())
  .then((data) => setResults(data))
  .catch((err) => console.error(err))
  }, [])

  function submitResult() {
    fetch(`${API_BASE}/results`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: name,
        score: Number(score),
        total_questions: questions.length,
        selected_difficulty: 'mixed'
      }),
    })
    .then((res) => res.json())
    .then((data) => {
      setMessage('Saved: ' + JSON.stringify(data))
      return fetch(`${API_BASE}/results`)
    })
    .then((res) => res.json())
    .then((data) => setResults(data))
    .catch((err) => setMessage('Error: ' + err.message))
  }

  return (
    <div>
      <h1> Quiz frontend</h1>
      <p>API health: {health}</p>

      <h2>Questions</h2>
      <ul>
        {questions.map((q, index) => (
          <li key={index}>
            {q.question} ({q.difficulty})
          </li>
        ))}
        </ul>
      <h2>Save a result</h2>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        />
        <input
      type = "number"
      placeholder="Score"
      value={score}
      onChange={(e) => setScore(e.target.value)}
      />
      <button onClick={submitResult}>Submit</button>
      <p>{message}</p>
      <h2>Results</h2>
      <ul>
        {results.map((r, index) => (
          <li key={index}>
            {r.name}: {r.score}/{r.total_questions}({r.percentage}%)
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App