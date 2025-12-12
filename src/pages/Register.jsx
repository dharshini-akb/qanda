import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import api from '../api/axios.js'
import { useAuth } from '../context/AuthContext.jsx'

const Register = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()
  const submit = async e => {
    e.preventDefault()
    setError('')
    try {
      const r = await api.post('/auth/register', { name, email, password })
      login(r.data)
      navigate('/')
    } catch (err) {
      setError(err?.response?.data?.message || 'Registration failed')
    }
  }
  return (
    <div className="container">
      <h1>Register</h1>
      <form onSubmit={submit} className="form">
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" required />
        <input value={email} onChange={e => setEmail(e.target.value)} placeholder="Email" type="email" required />
        <input value={password} onChange={e => setPassword(e.target.value)} placeholder="Password" type="password" required />
        <button type="submit">Create account</button>
      </form>
      {error && <p style={{ color: '#b91c1c' }}>{error}</p>}
      <p>Already have an account? <Link to="/login">Login</Link></p>
    </div>
  )
}

export default Register
