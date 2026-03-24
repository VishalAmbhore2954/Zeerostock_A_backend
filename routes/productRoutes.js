import express from 'express';
import { getProducts } from '../controllers/productController.js';

const router = express.Router();

router.get('/', (req, res) => {
    getProducts(req, res);
});

export default router;