import { Router } from "express";
import {
    createProduct,
    deleteProductDetails,
    getProduct,
    getProductByCategory,
    getProductByCategoryAndSubCategory,
    getProductDetails,
    searchProduct,
    updateProductDetails
} from "../controllers/productController.js";
import auth from '../middleware/auth.js'
import admin from "../middleware/admin.js";
const productRouter = Router()

productRouter.post('/create', auth, admin, createProduct)
productRouter.post('/get', getProduct)
productRouter.post('/get-product-by-category', getProductByCategory)
productRouter.post('/get-product-by-category-and-sub-category', getProductByCategoryAndSubCategory)
productRouter.post('/get-product-details', getProductDetails)
productRouter.put('/update-product-details', auth, admin, updateProductDetails)
productRouter.delete('/delete-product',auth, admin, deleteProductDetails)
productRouter.post('/search-product', searchProduct)

export default productRouter;