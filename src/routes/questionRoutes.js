import { Router } from 'express'
import auth from '../middleware/auth.js'
import { createQuestion, getQuestions, getQuestionById, updateQuestion, deleteQuestion } from '../controllers/questionController.js'

const router = Router()
router.get('/', getQuestions)
router.post('/', auth, createQuestion)
router.get('/:id', getQuestionById)
router.put('/:id', auth, updateQuestion)
router.delete('/:id', auth, deleteQuestion)

export default router
