export interface Story {
    id: string;
    title: string;
    author: string;
    genre: string;
    date: string;
    coverArtUrl?: string;
}

export interface GeneratedStoryData {
    title: string;
    content: string;
}