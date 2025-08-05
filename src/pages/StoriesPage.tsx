import React, { useState, useEffect } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import {
    fetchStoriesRequest,
    deleteStoryRequest,
    generateStoryRequest,
    saveStoryRequest,
    discardGeneratedStory
} from '../store/stories/actions';
import type { RootState } from '../store/rootReducer';
import type { Story, GeneratedStoryData } from '../api';
import DeleteConfirmationModal from '../components/DeleteConfirmationModal';
import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import { StoryIcon, UsersIcon } from '../components/Icons';
import Card from '../components/Card';
import GeneratedStoryDisplay from '../components/GeneratedStoryDisplay';
import FallingNumber from '../components/FallingNumber';

interface StoriesPageProps {
    triggerSignalLoss: () => void;
}

const StoryGeneratorSchema = Yup.object().shape({
    prompt: Yup.string().min(10, 'Prompt is too short.').max(500, 'Prompt is too long.').required('A prompt is required to generate a story.'),
    genre: Yup.string().required('Genre is required.'),
});

const StoriesPage: React.FC<StoriesPageProps> = ({ triggerSignalLoss }) => {
    const dispatch = useDispatch();
    const { stories, loading, error, isGenerating, generatedStory } = useSelector((state: RootState) => state.stories);
    
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [storyToDelete, setStoryToDelete] = useState<Story | null>(null);

    useEffect(() => {
        dispatch(fetchStoriesRequest());
    }, [dispatch]);

    const openDeleteModal = (story: Story) => {
        setStoryToDelete(story);
        setIsModalOpen(true);
    };

    const confirmDelete = () => {
        if (!storyToDelete) return;
        dispatch(deleteStoryRequest(storyToDelete.id));
        setIsModalOpen(false);
        setStoryToDelete(null);
        triggerSignalLoss();
    };

    const topAuthor = stories.length > 0 ? stories.reduce((acc, story) => {
        acc[story.author] = (acc[story.author] || 0) + 1;
        return acc;
    }, {} as Record<string, number>) : {};

    const mostProlific = Object.keys(topAuthor).length > 0 ? Object.keys(topAuthor).reduce((a, b) => topAuthor[a] > topAuthor[b] ? a : b) : 'N/A';
    
    const formInputClasses = "w-full bg-black/30 border border-cyan-500/30 rounded-lg p-3 text-white placeholder-gray-500 focus:border-cyan-400 focus:ring-0 transition-all";

    const handleSaveStory = (storyData: GeneratedStoryData, coverArtUrl?: string) => {
        dispatch(saveStoryRequest(storyData, formik.values.genre, coverArtUrl));
        formik.resetForm();
        triggerSignalLoss();
    };

    const handleDiscardStory = () => {
        dispatch(discardGeneratedStory());
    };

    const formik = useFormik({
        initialValues: {
            prompt: '',
            genre: 'Cyberpunk',
        },
        validationSchema: StoryGeneratorSchema,
        validateOnChange: true,
        validateOnBlur: true,
        onSubmit: (values) => {
            dispatch(generateStoryRequest(values.prompt, values.genre));
        },
    });

    return (
        <>
            <DeleteConfirmationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onConfirm={confirmDelete}
                title="Confirm Deletion"
            >
                <p className="text-gray-300">
                    Are you sure you want to permanently delete the story "<strong className="text-pink-400">{storyToDelete?.title}</strong>"? This action cannot be undone.
                </p>
            </DeleteConfirmationModal>
            <div className="p-8">
                <PageHeader title="Story Database" subtitle="Browse and manage all AI-generated narratives" />

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <StatCard title="Total Stories" value={loading ? '...' : <FallingNumber value={stories.length} />} isPositive icon={<StoryIcon className="h-8 w-8" />} />
                    <StatCard title="Top Genre" value="Cyberpunk" isPositive icon={<StoryIcon className="h-8 w-8" />} />
                    <StatCard title="Most Prolific" value={mostProlific} isPositive icon={<UsersIcon className="h-8 w-8" />} />
                    <StatCard title="Avg. Length" value={<><FallingNumber value={782} />w</>} isPositive icon={<StoryIcon className="h-8 w-8" />} />
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                    <div className="xl:col-span-2">
                        <div className="bg-gray-900/50 backdrop-blur-sm rounded-lg border border-cyan-500/30 overflow-hidden min-h-[30rem]">
                            {loading && stories.length === 0 ? (
                                <div className="flex items-center justify-center h-full min-h-[30rem]">
                                    <p className="text-cyan-400 animate-pulse text-lg tracking-widest">[ ACCESSING STORY DATABASE... ]</p>
                                </div>
                            ) : (
                            <div className="overflow-x-auto">
                                <table className="w-full text-left min-w-[640px]">
                                    <thead className="bg-black/30">
                                        <tr>
                                            <th scope="col" className="p-4 text-sm font-bold text-cyan-400 tracking-wider">Cover Art</th>
                                            <th scope="col" className="p-4 text-sm font-bold text-cyan-400 tracking-wider">Title</th>
                                            <th scope="col" className="p-4 text-sm font-bold text-cyan-400 tracking-wider">Author</th>
                                            <th scope="col" className="p-4 text-sm font-bold text-cyan-400 tracking-wider">Genre</th>
                                            <th scope="col" className="p-4 text-sm font-bold text-cyan-400 tracking-wider">Date</th>
                                            <th scope="col" className="p-4 text-sm font-bold text-cyan-400 tracking-wider text-right">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="[tr:first-child_&]:animate-[fadeIn_0.5s_ease-in-out]">
                                        {stories.map((story) => (
                                            <tr key={story.id} className="border-t border-cyan-500/10 hover:bg-pink-500/10 transition-colors">
                                                <td className="p-2">
                                                    <img 
                                                        src={story.coverArtUrl || 'https://placehold.co/128x192/111827/475569?text=N/A'} 
                                                        alt={`Cover for ${story.title}`}
                                                        className="w-16 h-24 object-cover rounded-md border-2 border-cyan-500/20"
                                                    />
                                                </td>
                                                <td className="p-4 text-white">{story.title}</td>
                                                <td className="p-4 text-gray-400 font-mono">{story.author}</td>
                                                <td className="p-4 text-gray-400">{story.genre}</td>
                                                <td className="p-4 text-gray-400 font-mono">{story.date}</td>
                                                <td className="p-4 text-right">
                                                    <button className="text-cyan-400 hover:text-cyan-200 text-sm font-bold transition-all hover:drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]">View</button>
                                                    <button onClick={() => openDeleteModal(story)} className="ml-4 text-pink-400 hover:text-pink-200 text-sm font-bold transition-all hover:drop-shadow-[0_0_5px_rgba(236,72,153,0.8)]">Delete</button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                            )}
                        </div>
                    </div>
                     <div className="xl:col-span-1">
                        <Card title="Generator Module" className="relative">
                            <form onSubmit={formik.handleSubmit} className="space-y-4">
                                <div>
                                    <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">Prompt</label>
                                    <textarea
                                        id="prompt"
                                        rows={6}
                                        {...formik.getFieldProps('prompt')}
                                        className={`${formInputClasses} ${formik.touched.prompt && formik.errors.prompt ? 'border-pink-500' : ''}`}
                                        placeholder="A lone cyborg detective in a rain-slicked city, hunting a rogue AI that sells memories on the black market..."
                                        disabled={isGenerating}
                                    />
                                    {formik.touched.prompt && formik.errors.prompt ? <p className="text-pink-500 text-xs mt-1">{formik.errors.prompt}</p> : null}
                                </div>
                                <div>
                                    <label htmlFor="genre" className="block text-sm font-medium text-gray-300 mb-2">Genre</label>
                                    <select
                                        id="genre"
                                        {...formik.getFieldProps('genre')}
                                        className={formInputClasses}
                                        disabled={isGenerating}
                                    >
                                        <option>Cyberpunk</option>
                                        <option>Noir</option>
                                        <option>Dystopian</option>
                                        <option>Sci-Fi</option>
                                        <option>Fantasy</option>
                                    </select>
                                </div>
                                 <button
                                    type="submit"
                                    className="w-full px-6 py-3 bg-cyan-600 text-white font-bold rounded-lg transition-all hover:bg-cyan-500 disabled:bg-gray-600 disabled:cursor-not-allowed"
                                    disabled={isGenerating || !formik.isValid}
                                >
                                    {isGenerating ? '[ COMPILING NARRATIVE... ]' : 'Generate Story'}
                                </button>
                            </form>
                            {generatedStory && (
                                <GeneratedStoryDisplay
                                    story={generatedStory}
                                    genre={formik.values.genre}
                                    onSave={handleSaveStory}
                                    onDiscard={handleDiscardStory}
                                />
                            )}
                        </Card>
                    </div>
                </div>
            </div>
        </>
    );
};

export default StoriesPage;