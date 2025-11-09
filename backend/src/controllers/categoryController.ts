import type { Request, Response } from 'express';
import Category, { type ICategoryDocument } from '../models/Category';
import type { ApiResponse } from '../types';



// Helper function outside the class
const generateRandomColor = (): string => {
  const colors = [
    '#EF4444', '#F59E0B', '#10B981', '#3B82F6', 
    '#6366F1', '#8B5CF6', '#EC4899', '#6B7280'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};

export class CategoryController {
  // Get all categories
  public async getCategories(req: Request, res: Response): Promise<void> {
    try {
      const categories = await Category.find().sort({ position: 1 });

      const response: ApiResponse<ICategoryDocument[]> = {
        success: true,
        data: categories
      };
      res.json(response);

    } catch (error) {
      console.error('Get categories error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  // Create new category
  public async createCategory(req: Request, res: Response): Promise<void> {
    try {
      const { name, color } = req.body;

      if (!name) {
        res.status(400).json({
          success: false,
          error: 'Category name is required'
        });
        return;
      }

      // Check if category already exists
      const existingCategory = await Category.findOne({ name });
      if (existingCategory) {
        res.status(400).json({
          success: false,
          error: 'Category already exists'
        });
        return;
      }

      // Get highest position to add new category at the end
      const highestPosition = await Category.findOne()
        .sort({ position: -1 })
        .select('position');
      
      const position = highestPosition ? highestPosition.position + 1 : 0;

      const newCategory: ICategoryDocument = new Category({
        name,
        color: color || generateRandomColor(),
        position,
        productCount: 0
      });

      await newCategory.save();

      const response: ApiResponse<ICategoryDocument> = {
        success: true,
        data: newCategory
      };
      res.json(response);

    } catch (error) {
      console.error('Create category error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }

  // Update category order
  public async updateCategoryOrder(req: Request, res: Response): Promise<void> {
    try {
      const { categories } = req.body;

      if (!categories || !Array.isArray(categories)) {
        res.status(400).json({
          success: false,
          error: 'Categories array is required'
        });
        return;
      }

      const bulkOps = categories.map((cat: any, index: number) => ({
        updateOne: {
          filter: { _id: cat._id },
          update: { position: index }
        }
      }));

      await Category.bulkWrite(bulkOps);

      const response: ApiResponse<null> = {
        success: true,
        message: 'Category order updated successfully'
      };
      res.json(response);

    } catch (error) {
      console.error('Update category order error:', error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
  }
}