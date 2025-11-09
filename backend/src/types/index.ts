export interface IProduct {
    _id?: string;
    barcode: string;
    description?: string;
    category: string;
    material?: number;
    quantity: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface ICategory {
    _id?: string;
    name: string;
    color: string;
    position: number;
    productCount: number;
}

export interface IUser {
    _id?: string;
    email: string;
    password: string;
    name: string;
    createdAt: Date;
}

export interface ApiResponse<T> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
}

export interface ScanProductResponse {
    product: IProduct;
    exists: boolean;
}