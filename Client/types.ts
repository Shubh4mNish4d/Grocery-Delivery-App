
export interface Product {
    _id: string;
    name: string;
    description: string;
    price: number;
    originalPrice: number;
    image: string;
    category: string;
    unit: string;
    stock: number;
    isOrganic: boolean;
    rating: number;
    reviewCount: number;
    __v: number;
    createdAt: string;
    updatedAt: string;
    discount: number;
    id: string;
}

export interface CartProduct extends Product{
    quantity:number
}
