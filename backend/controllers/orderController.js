import mongoose from "mongoose";
import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import cartModel from "../models/cartModel.js";
import Stripe from "../config/stripe.js";

export const cashOnDeliveryOrder = async (req, res) => {
    try {
        const userId = req.userId // middleware auth
        const { list_items, totalAmt, subTotalAmt, addressId } = req.body

        const payload = list_items.map(el => {
            return ({
                userId: userId,
                ordeId: `ORD-${new mongoose.Types.ObjectId()}`,
                productId: el.productId._id,
                product_details: {
                    name: el.productId.name,
                    image: el.productId.image
                },
                paymentId: '',
                payment_status: 'CASH ON DELIVERY',
                delivery_address: addressId,
                subTotalAmt: subTotalAmt,
                totalAmt: totalAmt,
            })
        })

        const generatedOrder = await orderModel.insertMany(payload)
        //remove items from cart
        const removeCartItems = await cartModel.deleteMany({ userId: userId })
        //update user 
        const updateInUser = await userModel.updateOne({ _id: userId }, { shopping_cart: [] })

        return res.json({
            message: 'Order Successfully',
            error: false,
            success: true,
            data: generatedOrder
        })

    } catch (error) {
        return res.status(500).json({
            message: error.message || 'Internal Server Error',
            error: true,
            success: false
        });
    }
}

export const priceWithDiscount = (price, discount = 0) => {
    const numericPrice = Number(price)
    const numericDiscount = Number(discount)

    const discountAmount = (numericPrice * numericDiscount) / 100
    const actualPrice = numericPrice - discountAmount

    // Stripe expects amount in cents (KES × 100), rounded to nearest integer
    return Math.round(actualPrice * 100)
}

export const onlinePayment = async (req, res) => {
    try {
        const userId = req.userId // middleware auth
        const { list_items, totalAmt, subTotalAmt, addressId } = req.body

        const user = await userModel.findById(userId)

        const line_items = list_items.map(item => {
            return {
                price_data: {
                    currency: 'kes',
                    product_data: {
                        name: item.productId.name,
                        images: item.productId.image,
                        metadata: {
                            productId: item.productId._id
                        }
                    },
                    unit_amount: priceWithDiscount(item.productId?.price ?? 0, item.productId?.discount ?? 0)
                },
                adjustable_quantity: {
                    enabled: true,
                    minimum: 1
                },
                quantity: item.quantity
            }
        })

        const params = {
            submit_type: 'pay',
            mode: 'payment',
            payment_method_types: ['card'],
            customer_email: user.email,
            metadata: {
                userId: userId,
                addressId: addressId
            },
            line_items: line_items,
            success_url: `${process.env.FRONTEND_URL}/success`,
            cancel_url: `${process.env.FRONTEND_URL}/cancel`,
        }
        const session = await Stripe.checkout.sessions.create(params)

        return res.status(200).json(session)

    } catch (error) {
        return res.status(500).json({
            message: error.message || 'Internal Server Error',
            error: true,
            success: false
        });
    }
}

const getOrderProductItems = async (lineitems, userId) => {
    const productList = []

    if (lineitems?.data?.length) {
        for (const item of lineitems.data) {
            const product = await Stripe.products.retrieve(item.price.product)

            const payload = {
                userId: userId,
                ordeId: `ORD-${new mongoose.Types.ObjectId()}`,
                productId: product.metadata.productId,
                product_details: {
                    name: product.name,
                    image: product.image
                },
                paymentId: product.payment_intent,
                payment_status: product.payment_status,
                delivery_address: product.metadata.addressId,
                subTotalAmt: Number(product.amount_total / 100),
                totalAmt: Number(product.amount_total / 100),
            }

            productList.push(payload)
        }
    }

    return productList
}

export const webhookStripe = async (req, res) => {
    const event = req.body;
    const endPointSecret = process.env.STRIPE_ENDPOINT_WEBHOOK_SECRET_KEY
    console.log('event', event)
    // Handle the event
    switch (event.type) {
        case 'checkout.session.completed':
            const session = event.data.object;
            const lineitems = await Stripe.checkout.sessions.listLineItems(session.id)
            const userId = session.metadata.userId
            const orderProduct = await getOrderProductItems(lineitems, userId)
            // Then define and call a method to handle the successful payment intent.
            // handlePaymentIntentSucceeded(paymentIntent);
            const order = await orderModel.insertMany(orderProduct)

            if (order) {
                const removeCartItems = userModel.findByIdAndUpdate(userId, {
                    shopping_cart: []
                })
                const removeCartProduct = cartModel.deleteMany(userId)
            }
            break;
        // ... handle other event types
        default:
            console.log(`Unhandled event type ${event.type}`);
    }

    // Return a response to acknowledge receipt of the event
    res.json({ received: true });

}
