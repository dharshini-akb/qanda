import Answer from '../models/Answer.js'

export const createAnswer = async (req, res) => {
  const { questionId, answerText } = req.body
  try {
    const a = await Answer.create({ questionId, answerText, authorId: req.user._id })
    res.status(201).json(a)
  } catch (e) {
    res.status(400).json({ message: 'Create failed' })
  }
}

export const getAnswersForQuestion = async (req, res) => {
  const { questionId } = req.params
  const list = await Answer.find({ questionId }).sort({ createdAt: -1 })
  res.json(list)
}

export const updateAnswer = async (req, res) => {
  const { id } = req.params
  const { answerText } = req.body
  const a = await Answer.findById(id)
  if (!a) return res.status(404).json({ message: 'Not found' })
  if (String(a.authorId) !== String(req.user._id)) return res.status(403).json({ message: 'Forbidden' })
  a.answerText = answerText ?? a.answerText
  await a.save()
  res.json(a)
}

export const deleteAnswer = async (req, res) => {
  const { id } = req.params
  const a = await Answer.findById(id)
  if (!a) return res.status(404).json({ message: 'Not found' })
  if (String(a.authorId) !== String(req.user._id)) return res.status(403).json({ message: 'Forbidden' })
  await a.deleteOne()
  res.json({ ok: true })
}
