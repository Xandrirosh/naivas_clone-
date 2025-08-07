import {Router} from 'express'
import auth from '../middleware/auth.js'
import { 
    addToCartItems,
    getCartItems, 
} from '../controllers/cartController.js'

const cartRouter = Router()

cartRouter.post('/create', auth, addToCartItems)
cartRouter.get('/get',auth,getCartItems)

export default cartRouter