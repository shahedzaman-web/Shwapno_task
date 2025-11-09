import mongoose, { Document, Schema } from 'mongoose';

export interface IProductDocument extends Document {
  barcode: string;
  description?: string;
  category: string;
  quantity: number;
  createdAt: Date;
  updatedAt: Date;
  material?: number;
}

const ProductSchema: Schema = new Schema({
  barcode: {
    type: String,
    required: true,
    index: true
  },
  material: {
    type: Number,
    default: 0
  },
  description: String,
  category: {
    type: String,
    default: 'Uncategorized',
    index: true
  },
  quantity: {
    type: Number,
    default: 1
  }
}, {
  timestamps: true
});

// Compound index for efficient queries
ProductSchema.index({ barcode: 1, category: 1 });

export default mongoose.model<IProductDocument>('Product', ProductSchema);