import { useState, useEffect } from 'react'

function App() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [token, setToken] = useState(localStorage.getItem('token')) // remember login after refresh
  const [error, setError] = useState('')
  const [tasks, setTasks] = useState([])
  const [newTitle, setNewTitle] = useState('')

  // A helper that calls our API with the login ticket attached
  async function api(url, method = 'GET', body) {
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      body: body ? JSON.stringify(body) : undefined,
    })
    if (res.status === 401) { logout(); return null } // ticket expired: log out
    return res.json()
  }

  // Runs whenever "token" changes: load my tasks once I'm logged in
  useEffect(() => {
    if (token) api('/api/tasks').then((data) => data && setTasks(data))
  }, [token])

  async function handleLogin(e) {
    e.preventDefault()
    setError('')
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    const data = await res.json()
    if (!res.ok) return setError(data.error)
    localStorage.setItem('token', data.token)
    setToken(data.token)
  }

  function logout() {
    localStorage.removeItem('token')
    setToken(null)
    setTasks([])
  }

  async function addTask(e) {
    e.preventDefault()
    if (!newTitle.trim()) return
    const task = await api('/api/tasks', 'POST', { title: newTitle })
    if (task) setTasks([task, ...tasks]) // put the new task at the top
    setNewTitle('')
  }

  async function toggleTask(task) {
    const updated = await api(`/api/tasks/${task._id}`, 'PUT', { completed: !task.completed })
    if (updated) setTasks(tasks.map((t) => (t._id === task._id ? updated : t)))
  }

  async function deleteTask(id) {
    await api(`/api/tasks/${id}`, 'DELETE')
    setTasks(tasks.filter((t) => t._id !== id))
  }

  // Not logged in: show the login form
  if (!token) {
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

  // Logged in: show my tasks
  return (
    <div>
      <h1>My Tasks</h1>
      <button onClick={logout}>Log out</button>

      <form onSubmit={addTask}>
        <input placeholder="New task" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} />
        <button type="submit">Add</button>
      </form>

      <ul>
        {tasks.map((task) => (
          <li key={task._id}>
            <input type="checkbox" checked={task.completed} onChange={() => toggleTask(task)} />
            <span style={{ textDecoration: task.completed ? 'line-through' : 'none' }}>{task.title}</span>
            <button onClick={() => deleteTask(task._id)}>Delete</button>
          </li>
        ))}
      </ul>
      {tasks.length === 0 && <p>No tasks yet. Add one above!</p>}
    </div>
  )
}

export default App
