import { useEffect, useState } from 'react'
import api from '../api/axios.js'
import QuestionCard from '../components/QuestionCard.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const AllQuestions = () => {
  const [questions, setQuestions] = useState([])
  const { user, token } = useAuth()
  const [editId, setEditId] = useState('')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')

  const load = () => api.get('/questions').then(r => setQuestions(r.data))
  useEffect(() => { load() }, [])

  const startEdit = q => {
    setEditId(q._id)
    setTitle(q.title)
    setDescription(q.description)
    setTags((q.tags || []).join(', '))
  }

  const save = async e => {
    e.preventDefault()
    const payload = { title, description, tags: tags.split(',').map(t => t.trim()).filter(Boolean) }
    await api.put(`/questions/${editId}`, payload)
    setEditId('')
    setTitle('')
    setDescription('')
    setTags('')
    load()
  }

  const cancel = () => { setEditId(''); setTitle(''); setDescription(''); setTags('') }

  const remove = async q => {
    if (!confirm('Delete this question?')) return
    await api.delete(`/questions/${q._id}`)
    load()
  }

  return (
    <div className="container">
      <h1>All Questions</h1>
      <div className="grid">
        {questions.map(q => (
          <div key={q._id} className="card">
            {editId === q._id ? (
              <form onSubmit={save} className="form">
                <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Title" required />
                <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Description" required />
                <input value={tags} onChange={e => setTags(e.target.value)} placeholder="Tags comma-separated" />
                <div className="action-row">
                  <button type="submit" className="btn btn-primary">Update</button>
                  <button type="button" onClick={cancel} className="btn btn-secondary">Cancel</button>
                </div>
              </form>
            ) : (
              <>
                <QuestionCard question={q} />
                {token && user && q.authorId === user.id && (
                  <div className="action-row">
                    <button onClick={() => startEdit(q)} className="btn btn-primary btn-sm">Edit</button>
                    <button onClick={() => remove(q)} className="btn btn-danger btn-sm">Delete</button>
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default AllQuestions
