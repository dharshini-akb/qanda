import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios.js'

const AskQuestion = () => {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')
  const navigate = useNavigate()
  const submit = async e => {
    e.preventDefault()
    const payload = { title, description, tags: tags.split(',').map(t => t.trim()).filter(Boolean) }
    const r = await api.post('/questions', payload)
    navigate(`/question/${r.data._id}`)
  }
  return (
    <div className="container">
      <h1>Ask a Question</h1>
      <form onSubmit={submit} className="form">
        <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" required />
        <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" required />
        <input value={tags} onChange={e => setTags(e.target.value)} placeholder="Tags comma-separated" />
        <button type="submit">Post</button>
      </form>
    </div>
  )
}

export default AskQuestion
