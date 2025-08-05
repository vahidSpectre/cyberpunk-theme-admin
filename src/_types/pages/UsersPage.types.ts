export interface User {
    id: string;
    username: string;
    email: string;
    stories: number;
    status: 'Active' | 'Banned';
    avatarUrl: string;
    location?: {
        lat: number;
        lng: number;
        city: string;
        country: string;
    };
}