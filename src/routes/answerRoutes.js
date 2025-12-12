import { Router } from 'express'
import auth from '../middleware/auth.js'
import { createAnswer, getAnswersForQuestion, updateAnswer, deleteAnswer } from '../controllers/answerController.js'

const router = Router()
router.get('/question/:questionId', getAnswersForQuestion)
router.post('/', auth, createAnswer)
router.put('/:id', auth, updateAnswer)
router.delete('/:id', auth, deleteAnswer)

export default router
