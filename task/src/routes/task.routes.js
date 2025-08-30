import Router from 'express'
import { requireAuth } from '../middleware/auth.js'
import { createTask, deleteTask, listTasks } from '../controllers/task.controller.js'


const router= Router()
router.route('/').get(requireAuth,listTasks)
router.route('/').post(requireAuth,createTask)
router.route('/:id').delete(requireAuth,deleteTask)
export default router