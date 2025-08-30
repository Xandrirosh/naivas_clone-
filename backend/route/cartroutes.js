import {Router} from 'express'
import auth from '../middleware/auth.js'
import { 
    addToCartItems,
    deleteCartItemQty,
    getCartItems,
    updateCartItemQty, 
} from '../controllers/cartController.js'

const cartRouter = Router()

cartRouter.post('/create', auth, addToCartItems)
cartRouter.get('/get',auth,getCartItems)
cartRouter.put('/update-qty',auth,updateCartItemQty)
cartRouter.delete('/delete-cart-item',auth, deleteCartItemQty)

export default cartRouter