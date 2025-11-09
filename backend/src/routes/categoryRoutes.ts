import { Router } from 'express';
import { CategoryController } from '../controllers/categoryController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();
const categoryController = new CategoryController();

router.get('/', authMiddleware, categoryController.getCategories);
router.post('/', authMiddleware, categoryController.createCategory);
router.put('/order', authMiddleware, categoryController.updateCategoryOrder);

export default router;