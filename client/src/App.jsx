import { useState } from 'react'

function App() {
  // "state" = values React remembers and shows on screen
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [user, setUser] = useState(null)
  const [error, setError] = useState('')

  async function handleLogin(e) {
    e.preventDefault() // stop the page from reloading
    setError('')
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    const data = await res.json()
    if (!res.ok) return setError(data.error)
    localStorage.setItem('token', data.token) // keep the ticket for later
    setUser(data.user)
  }

  if (user) return <h1>Welcome, {user.name}!</h1>

  return (
    <form onSubmit={handleLogin}>
      <h1>Log in</h1>
      <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button type="submit">Log in</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  )
}

export default App
