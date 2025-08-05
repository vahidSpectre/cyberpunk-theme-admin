export interface FlaggedStory {
    id: string;
    title: string;
    author: string;
    authorId: string;
    genre: string;
    date: string;
    content: string; // The full content
    flagReason: 'Violent Content' | 'Hate Speech' | 'Spam/Gibberish';
    flaggedSnippet: string;
}

export interface ModerationPageProps {
    triggerSignalLoss: () => void;
}
