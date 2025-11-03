import { Product } from "../product-model/product";

export interface Order {
    id: number;
    userId: number;
    product: Product;
    quantity: number;
    orderDate: string;
}