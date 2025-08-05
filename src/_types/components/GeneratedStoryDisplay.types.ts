import type { GeneratedStoryData } from "../pages/StoriesPage.types";

export interface GeneratedStoryDisplayProps {
    story: GeneratedStoryData;
    genre: string;
    onSave: (story: GeneratedStoryData, coverArtUrl?: string) => void;
    onDiscard: () => void;
}