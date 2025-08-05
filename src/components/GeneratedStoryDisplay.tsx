import React, { useState } from 'react';
import Card from './Card';
import type { GeneratedStoryDisplayProps } from '../_types/components/GeneratedStoryDisplay.types';
import { generateCoverArt } from '../api';

const GeneratedStoryDisplay: React.FC<GeneratedStoryDisplayProps> = ({ story, genre, onSave, onDiscard }) => {
    const [isGeneratingImage, setIsGeneratingImage] = useState(false);
    const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
    const [imageError, setImageError] = useState<string | null>(null);

    const handleGenerateImage = async () => {
        setIsGeneratingImage(true);
        setImageError(null);
        try {
            const imageUrl = await generateCoverArt(story.title, genre, story.content);
            setGeneratedImageUrl(imageUrl);
        } catch (error) {
            console.error("Image generation failed:", error);
            setImageError(error instanceof Error ? error.message : "An unknown error occurred.");
        } finally {
            setIsGeneratingImage(false);
        }
    };

    return (
        <div className="mt-8 animate-[fadeIn_0.5s_ease-in-out]">
            <Card title="[ Generated Narrative Fragment ]" contentClassName="flex flex-col">
                
                {generatedImageUrl && (
                    <div className="mb-6 animate-[fadeIn_0.5s_ease-in-out]">
                        <img src={generatedImageUrl} alt={`AI-generated cover for ${story.title}`} className="w-full h-auto object-cover rounded-lg border-2 border-cyan-500/50 shadow-lg shadow-cyan-500/20"/>
                    </div>
                )}

                <h4 className="text-2xl font-bold text-cyan-300 font-orbitron glitch" data-text={story.title}>{story.title}</h4>
                <p className="text-sm text-pink-400 font-mono mt-1 mb-4">[ GENRE: {genre.toUpperCase()} ]</p>
                <div className="max-h-72 overflow-y-auto pr-4 mb-6 text-gray-300 whitespace-pre-wrap leading-relaxed">
                    {story.content}
                </div>

                {imageError && (
                    <div className="my-2 p-3 bg-pink-900/50 border border-pink-500/50 text-pink-300 text-xs rounded-lg">
                        <strong>Image Generation Failed:</strong> {imageError}
                    </div>
                )}
                
                <div className="flex justify-end space-x-4 border-t border-cyan-500/20 pt-4 mt-auto">
                    <button
                        onClick={handleGenerateImage}
                        disabled={isGeneratingImage}
                        className="px-6 py-2 bg-purple-600 text-white font-bold rounded-lg hover:bg-purple-500 transition-all disabled:bg-gray-600 disabled:cursor-not-allowed"
                    >
                       {isGeneratingImage ? '[ GENERATING ART... ]' : (generatedImageUrl ? 'Regenerate Art' : 'Generate Cover Art')}
                    </button>
                    <button
                        onClick={onDiscard}
                        className="px-6 py-2 bg-pink-600/80 text-white font-bold rounded-lg hover:bg-pink-500 transition-all"
                    >
                        Discard
                    </button>
                    <button
                        onClick={() => onSave(story, generatedImageUrl || undefined)}
                        className="px-6 py-2 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-500 transition-all"
                    >
                        Save to Archives
                    </button>
                </div>
            </Card>
        </div>
    );
};

export default GeneratedStoryDisplay;