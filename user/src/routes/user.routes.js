import Router from 'express'
import { login, me, register } from '../controllers/user.controller.js'


const router= Router()
router.route('/register').post(register)
router.route('/login').post(login)
router.route('/me',me)

export default router