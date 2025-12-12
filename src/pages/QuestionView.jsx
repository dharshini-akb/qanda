import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import api from '../api/axios.js'
import AnswerCard from '../components/AnswerCard.jsx'
import { useAuth } from '../context/AuthContext.jsx'

const QuestionView = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [question, setQuestion] = useState(null)
  const [answers, setAnswers] = useState([])
  const [text, setText] = useState('')
  const { token, user } = useAuth()
  const [editQ, setEditQ] = useState(false)
  const [qTitle, setQTitle] = useState('')
  const [qDesc, setQDesc] = useState('')
  const [qTags, setQTags] = useState('')
  const [editAnswerId, setEditAnswerId] = useState('')
  const [editAnswerText, setEditAnswerText] = useState('')

  const load = async () => {
    const r = await api.get(`/questions/${id}`)
    setQuestion(r.data.question)
    setAnswers(r.data.answers)
  }

  useEffect(() => { load() }, [id])

  const submit = async e => {
    e.preventDefault()
    if (!text.trim()) return
    await api.post('/answers', { questionId: id, answerText: text })
    setText('')
    load()
  }

  const startEditQuestion = () => {
    setQTitle(question.title)
    setQDesc(question.description)
    setQTags((question.tags || []).join(', '))
    setEditQ(true)
  }

  const saveQuestion = async e => {
    e?.preventDefault()
    const payload = {
      title: qTitle,
      description: qDesc,
      tags: qTags.split(',').map(t => t.trim()).filter(Boolean)
    }
    await api.put(`/questions/${id}`, payload)
    setEditQ(false)
    load()
  }

  const deleteQuestion = async () => {
    if (!confirm('Delete this question?')) return
    await api.delete(`/questions/${id}`)
    navigate('/questions')
  }

  const startEditAnswer = a => {
    setEditAnswerId(a._id)
    setEditAnswerText(a.answerText)
  }

  const saveAnswer = async e => {
    e?.preventDefault()
    if (!editAnswerId) return
    await api.put(`/answers/${editAnswerId}`, { answerText: editAnswerText })
    setEditAnswerId('')
    setEditAnswerText('')
    load()
  }

  const deleteAnswer = async a => {
    if (!confirm('Delete this answer?')) return
    await api.delete(`/answers/${a._id}`)
    load()
  }

  if (!question) return <div className="container">Loading...</div>

  return (
    <div className="container">
      {!editQ ? (
        <>
          <h1>{question.title}</h1>
          <p>{question.description}</p>
          <div className="card-tags">
            {question.tags?.map((t, i) => <span className="tag" key={i}>{t}</span>)}
          </div>
          {user && question.authorId === user.id && (
            <div className="action-row">
              <button onClick={startEditQuestion} className="btn btn-primary btn-sm">Edit</button>
              <button onClick={deleteQuestion} className="btn btn-danger btn-sm">Delete</button>
            </div>
          )}
        </>
      ) : (
        <form onSubmit={saveQuestion} className="form">
          <input value={qTitle} onChange={e => setQTitle(e.target.value)} placeholder="Title" required />
          <textarea value={qDesc} onChange={e => setQDesc(e.target.value)} placeholder="Description" required />
          <input value={qTags} onChange={e => setQTags(e.target.value)} placeholder="Tags comma-separated" />
          <div className="action-row">
            <button type="submit" className="btn btn-primary">Update</button>
            <button type="button" onClick={() => setEditQ(false)} className="btn btn-secondary">Cancel</button>
          </div>
        </form>
      )}
      <h2>Answers</h2>
      <div className="answers">
        {answers.map(a => (
          <div key={a._id} className="answer">
            {editAnswerId === a._id ? (
              <form onSubmit={saveAnswer} className="form">
                <textarea value={editAnswerText} onChange={e => setEditAnswerText(e.target.value)} required />
                <div className="action-row">
                  <button type="submit" className="btn btn-primary">Update</button>
                  <button type="button" onClick={() => { setEditAnswerId(''); setEditAnswerText('') }} className="btn btn-secondary">Cancel</button>
                </div>
              </form>
            ) : (
              <>
                <AnswerCard answer={a} />
                {user && a.authorId === user.id && (
                  <div className="action-row">
                    <button onClick={() => startEditAnswer(a)} className="btn btn-primary btn-sm">Edit</button>
                    <button onClick={() => deleteAnswer(a)} className="btn btn-danger btn-sm">Delete</button>
                  </div>
                )}
              </>
            )}
          </div>
        ))}
      </div>
      {token && (
        <form onSubmit={submit} className="form">
          <textarea value={text} onChange={e => setText(e.target.value)} placeholder="Write an answer" required />
          <button type="submit">Submit</button>
        </form>
      )}
    </div>
  )
}

export default QuestionView
