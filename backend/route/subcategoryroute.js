import { Router } from "express";
import { createSubCategory, deleteSubCategory, getSubCategory, updateSubCategory } from "../controllers/subCategoryController.js";
import auth from "../middleware/auth.js";

const subCategoryRoute = Router();

subCategoryRoute.post('/create', auth, createSubCategory);
subCategoryRoute.post('/get', auth, getSubCategory)
subCategoryRoute.put('/update', auth, updateSubCategory)
subCategoryRoute.delete('/delete', auth, deleteSubCategory)

export default subCategoryRoute;