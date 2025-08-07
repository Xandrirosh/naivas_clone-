import {Router} from 'express';
import { createCategory, deleteCategory, getCategories, updateCategory} from '../controllers/categoryController.js';
import auth from '../middleware/auth.js';
const categoryRouter = Router();
// Define routes for category operations
categoryRouter.post('/add-category', auth, createCategory);
categoryRouter.get('/get-category', getCategories);
categoryRouter.put('/update-category', auth, updateCategory);
categoryRouter.delete('/delete-category', auth, deleteCategory);

export default categoryRouter;