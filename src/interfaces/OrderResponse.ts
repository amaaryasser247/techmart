import { Brand } from "./Brand";
import { CartProduct } from "./CartResponse";
import { Category } from "./Category";
import { Subcategory } from "./Subcategory";

export interface Order {
    shippingAddress: ShippingAddress;
    taxPrice: number;
    shippingPrice: number;
    totalOrderPrice: number;
    paymentMethodType: string;
    isPaid: boolean;
    isDelivered: boolean;
    _id: string;
    user: User;
    cartItems: CartProduct[];
    paidAt: Date;
    createdAt: Date;
    updatedAt: Date;
    id: number;
    __v: number;
}

export interface Product {
    subcategory: Subcategory[];
    ratingsQuantity: number;
    _id: string;
    title: string;
    imageCover: string;
    category: Category;
    brand: Brand;
    ratingsAverage: number;
    id: string;
}



export interface ShippingAddress {
    details: string;
    phone: string;
    city: string;
}

export interface User {
    _id: string;
    name: string;
    email: string;
    phone: string;
}