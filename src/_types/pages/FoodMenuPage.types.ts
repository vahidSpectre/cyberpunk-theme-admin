export interface FoodItem {
    id: string;
    name: string;
    category: 'Main' | 'Side' | 'Beverage' | 'Dessert';
    price: number;
    description: string;
    available: boolean;
    imageUrl?: string;
}
