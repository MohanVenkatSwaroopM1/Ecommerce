import { Product } from "../product-model/product";

export interface Cart {
    cartId: number;
    userId: number;
    product: Product;
    quantity: number;
}