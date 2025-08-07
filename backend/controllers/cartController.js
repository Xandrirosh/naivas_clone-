import cartModel from '../models/cartModel.js'
import userModel from '../models/userModel.js'

export const addToCartItems = async (req, res) => {
    try {
        const userId = req.userId
        const { productId } = req.body

        if (!productId) {
            return res.status(400).json({
                message: 'provide productId',
                error: true,
                success: false
            })
        }
        const checkItemCart = await cartModel.findOne({
            userId: userId,
            productId: productId
        })

        if (checkItemCart) {
            return res.status(400).json({
                message: 'Item already in cart'
            })
        }
        const cartItem = new cartModel({
            productId: productId,
            quantity: 1,
            userId: userId
        })
        const save = await cartItem.save()

        const updateShoppingCartUser = await userModel.updateOne({ _id: userId }, {
            $push: {
                shopping_cart: productId
            }
        })

        return res.json({
            data: save,
            message: 'Item added successfully',
            error: false,
            success: true
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message || 'Internal Server Error',
            error: true,
            success: false
        });
    }
}

export const getCartItems = async (req, res) => {
    try {
        const userId = req.userId
        const cartItem = await cartModel.find({
            userId: userId
        }).populate('productId')

        return res.json({
            data: cartItem,
            error: false,
            success: true
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message || 'Internal Server Error',
            error: true,
            success: false
        });
    }
}