import Question from '../models/Question.js'
import Answer from '../models/Answer.js'

export const createQuestion = async (req, res) => {
  const { title, description, tags } = req.body
  try {
    const q = await Question.create({ title, description, tags, authorId: req.user._id })
    res.status(201).json(q)
  } catch (e) {
    res.status(400).json({ message: 'Create failed' })
  }
}

export const getQuestions = async (req, res) => {
  const list = await Question.find().sort({ createdAt: -1 })
  res.json(list)
}

export const getQuestionById = async (req, res) => {
  const { id } = req.params
  const q = await Question.findById(id)
  if (!q) return res.status(404).json({ message: 'Not found' })
  const answers = await Answer.find({ questionId: id }).sort({ createdAt: -1 })
  res.json({ question: q, answers })
}

export const updateQuestion = async (req, res) => {
  const { id } = req.params
  const { title, description, tags } = req.body
  const q = await Question.findById(id)
  if (!q) return res.status(404).json({ message: 'Not found' })
  if (String(q.authorId) !== String(req.user._id)) return res.status(403).json({ message: 'Forbidden' })
  q.title = title ?? q.title
  q.description = description ?? q.description
  q.tags = tags ?? q.tags
  await q.save()
  res.json(q)
}

export const deleteQuestion = async (req, res) => {
  const { id } = req.params
  const q = await Question.findById(id)
  if (!q) return res.status(404).json({ message: 'Not found' })
  if (String(q.authorId) !== String(req.user._id)) return res.status(403).json({ message: 'Forbidden' })
  await Answer.deleteMany({ questionId: id })
  await q.deleteOne()
  res.json({ ok: true })
}
