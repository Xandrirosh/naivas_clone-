import {Router} from 'express'
import auth from '../middleware/auth.js'
import { cashOnDeliveryOrder, onlinePayment, webhookStripe } from '../controllers/orderController.js'

const orderRouter = Router()

orderRouter.post('/cash-on-delivery', auth, cashOnDeliveryOrder)
orderRouter.post('/checkout', auth, onlinePayment)
orderRouter.post('webhook', webhookStripe)
export default orderRouter