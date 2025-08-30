import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
dotenv.config()
import cookieParser from 'cookie-parser'
import morgan from 'morgan'
import helmet from 'helmet'
import colors from 'colors'
import connectDB from './config/connectDB.js'
import userRouter from './route/userroute.js'
import categoryRouter from './route/categoryroute.js'
import uploadRouter from './route/uploadroute.js'
import subCategoryRoute from './route/subcategoryroute.js'
import productRouter from './route/productroutes.js'
import cartRouter from './route/cartroutes.js'
import addressRouter from './route/addressroute.js'
import orderRouter from './route/orderRoute.js'

const PORT = process.env.PORT || 8000

const app = express()

app.use(cors({
    credentials: true,
    origin: process.env.FRONTEND_URL
}))

app.use(express.json())
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser())
app.disable('x-powered-by')
app.use(morgan('dev'))
app.use(helmet({
    crossOriginResourcePolicy: false
}))

app.use('/api/user', userRouter)
app.use('/api/category', categoryRouter)
app.use('/api/file', uploadRouter)
app.use('/api/subcategory', subCategoryRoute)
app.use('/api/product', productRouter)
app.use('/api/cart', cartRouter)
app.use('/api/address', addressRouter)
app.use('/api/order', orderRouter)

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`server is running on port ${PORT}`)
    })
})
