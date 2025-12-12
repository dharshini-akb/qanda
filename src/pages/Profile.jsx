import { useEffect, useState } from 'react'
import api from '../api/axios.js'
import { useAuth } from '../context/AuthContext.jsx'

const Profile = () => {
  const { user, setUser } = useAuth()
  const [name, setName] = useState(user?.name || '')
  const [avatarUrl, setAvatarUrl] = useState(user?.avatarUrl || '')

  useEffect(() => {
    if (!user) {
      api.get('/users/me').then(r => {
        setUser(r.data)
        setName(r.data.name || '')
        setAvatarUrl(r.data.avatarUrl || '')
      })
    }
  }, [])

  const submit = async e => {
    e.preventDefault()
    const r = await api.put('/users/me', { name, avatarUrl })
    setUser(r.data)
  }

  return (
    <div className="container">
      <h1>Profile</h1>
      {avatarUrl ? (
        <img src={avatarUrl} alt="avatar" style={{ width: 80, height: 80, borderRadius: '50%', objectFit: 'cover', border: '1px solid #e2e8f0', marginBottom: 12 }} />
      ) : null}
      <form onSubmit={submit} className="form">
        <input value={name} onChange={e => setName(e.target.value)} placeholder="Name" required />
        <input value={avatarUrl} onChange={e => setAvatarUrl(e.target.value)} placeholder="Avatar URL" />
        <button type="submit">Save</button>
      </form>
    </div>
  )
}

export default Profile
