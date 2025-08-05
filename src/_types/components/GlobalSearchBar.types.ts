export interface SearchResultItem {
    id: string;
    title: string;
    description: string;
    link: string;
}

export interface SearchResult {
    users: SearchResultItem[];
    stories: SearchResultItem[];
    products: SearchResultItem[];
}
