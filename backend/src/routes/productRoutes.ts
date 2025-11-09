import { Router } from 'express';
import { ProductController } from '../controllers/productController';
import { authMiddleware } from '../middleware/authMiddleware';

const router = Router();
const productController = new ProductController();

router.get('/', authMiddleware, productController.getProducts);
router.get('/search', authMiddleware, productController.searchProducts);
router.get('/scan/:barcode', authMiddleware, productController.scanProduct);
router.put('/:productId/category', authMiddleware, productController.updateProductCategory);

export default router;