import type { Request, Response } from 'express';
import Product, { type IProductDocument } from '../models/Product';
import Category from '../models/Category';
import axios from 'axios';
import type { ApiResponse, ScanProductResponse } from '../types';

const EXTERNAL_API_BASE = 'https://assessment.shwapno.app/product';

// Helper function to update category count
const updateCategoryCount = async (categoryName: string): Promise<void> => {
    const count = await Product.countDocuments({ category: categoryName });
    await Category.findOneAndUpdate(
        { name: categoryName },
        { productCount: count },
        { upsert: true, new: true }
    );
};
export class ProductController {
    // Scan barcode and fetch product details
    public async scanProduct(req: Request, res: Response): Promise<void> {
        try {
            const { barcode } = req.params;
            console.log('Scanning barcode:', barcode);
            if (!barcode) {
                res.status(400).json({
                    success: false,
                    error: 'Barcode is required'
                });
                return;
            }
            // Check if product already exists

            // Fetch from external API
            try {
                const existingProduct = await Product.findOne({ barcode })
                console.log('Existing product:', existingProduct);
                if (existingProduct) {
                    const response: ApiResponse<ScanProductResponse> = {
                        success: true,
                        data: {
                            product: existingProduct,
                            exists: true
                        }
                    };
                    res.json(response);
                    return;
                }

                const externalResponse = await axios.get(`${EXTERNAL_API_BASE}/${barcode}`);
                console.log('External API response:', externalResponse.data);
                const productData = externalResponse.data;
                console.log('External product data:', productData);
                // Create new product
                const newProduct: IProductDocument = new Product({
                    barcode,
                    description: productData.product?.description,
                    material: productData.product?.material || 0,
                    category: 'Uncategorized',
                    quantity: 1
                });

                await newProduct.save();

                // Update Uncategorized count
                await updateCategoryCount('Uncategorized');

                const response: ApiResponse<ScanProductResponse> = {
                    success: true,
                    data: {
                        product: newProduct,
                        exists: false
                    }
                };
                res.json(response);

            } catch (externalError) {
                console.error('External API error:', externalError);
                res.status(404).json({
                    success: false,
                    error: 'Product not found in external database'
                });
            }

        } catch (error) {
            console.error('Scan product error:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error'
            });
        }
    }

    // Get all products with optional category filter
    public async getProducts(req: Request, res: Response): Promise<void> {
        try {
            const { category } = req.query;
            const filter = category ? { category } : {};

            const products = await Product.find(filter).sort({ createdAt: -1 });

            const response: ApiResponse<IProductDocument[]> = {
                success: true,
                data: products
            };
            res.json(response);

        } catch (error) {
            console.error('Get products error:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error'
            });
        }
    }

    // Update product category
    public async updateProductCategory(req: Request, res: Response): Promise<void> {
        try {
            const { productId } = req.params;
            const { category } = req.body;

            if (!category) {
                res.status(400).json({
                    success: false,
                    error: 'Category is required'
                });
                return;
            }

            const product = await Product.findById(productId);
            if (!product) {
                res.status(404).json({
                    success: false,
                    error: 'Product not found'
                });
                return;
            }

            const oldCategory = product.category;
            product.category = category;
            await product.save();

            // Update category counts
            await updateCategoryCount(oldCategory);
            await updateCategoryCount(category);

            const response: ApiResponse<IProductDocument> = {
                success: true,
                data: product
            };
            res.json(response);

        } catch (error) {
            console.error('Update product category error:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error'
            });
        }
    }

    // Search products
    public async searchProducts(req: Request, res: Response): Promise<void> {
        try {
            const { query } = req.query;

            if (!query) {
                res.status(400).json({
                    success: false,
                    error: 'Search query is required'
                });
                return;
            }

            const products = await Product.find({
                $or: [
                    { name: { $regex: query, $options: 'i' } },
                    { description: { $regex: query, $options: 'i' } },
                    { barcode: { $regex: query, $options: 'i' } }
                ]
            });

            const response: ApiResponse<IProductDocument[]> = {
                success: true,
                data: products
            };
            res.json(response);

        } catch (error) {
            console.error('Search products error:', error);
            res.status(500).json({
                success: false,
                error: 'Internal server error'
            });
        }
    }


}