export interface Category {
    id: string;
    name: string;
    description: string;
    productCount: number;
}

export interface CategoriesPageProps {
    triggerSignalLoss: () => void;
}
