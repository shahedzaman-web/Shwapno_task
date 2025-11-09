import mongoose, { Document, Schema } from 'mongoose';

export interface ICategoryDocument extends Document {
    name: string;
    color: string;
    position: number;
    productCount: number;
    createdAt: Date;
    updatedAt: Date;
}

const CategorySchema: Schema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true
    },
    color: {
        type: String,
        default: '#6B7280'
    },
    position: {
        type: Number,
        default: 0
    },
    productCount: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

export default mongoose.model<ICategoryDocument>('Category', CategorySchema);