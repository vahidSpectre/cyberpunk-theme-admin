import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchModerationQueueRequest, approveStoryRequest, warnUserRequest, deleteFlaggedStoryRequest } from '../store/moderation/actions';
import type { RootState } from '../store/rootReducer';
import type { FlaggedStory } from '../_types/pages/ModerationPage.types';
import PageHeader from '../components/PageHeader';
import Card from '../components/Card';
import DeleteConfirmationModal from '../components/DeleteConfirmationModal';
import ConfirmationModal from '../components/ConfirmationModal';
import { UsersIcon } from '../components/Icons';

interface ModerationPageProps {
    triggerSignalLoss: () => void;
}

const ModerationPage: React.FC<ModerationPageProps> = ({ triggerSignalLoss }) => {
    const dispatch = useDispatch();
    const { queue, loading } = useSelector((state: RootState) => state.moderation);
    
    const [storyToDelete, setStoryToDelete] = useState<FlaggedStory | null>(null);
    const [storyToWarn, setStoryToWarn] = useState<FlaggedStory | null>(null);
    const [storyToView, setStoryToView] = useState<FlaggedStory | null>(null);

    useEffect(() => {
        dispatch(fetchModerationQueueRequest());
    }, [dispatch]);

    const handleApprove = (storyId: string) => {
        dispatch(approveStoryRequest(storyId));
        triggerSignalLoss();
    };

    const confirmDelete = () => {
        if (!storyToDelete) return;
        dispatch(deleteFlaggedStoryRequest(storyToDelete.id));
        setStoryToDelete(null);
        triggerSignalLoss();
    };
    
    const confirmWarn = () => {
        if (!storyToWarn) return;
        dispatch(warnUserRequest(storyToWarn.id, storyToWarn.authorId));
        setStoryToWarn(null);
        triggerSignalLoss();
    };

    if (loading && queue.length === 0) {
        return (
            <div className="p-8 flex items-center justify-center h-full min-h-[calc(100vh-4rem)]">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-cyan-400 animate-pulse">[ SCANNING FOR POLICY VIOLATIONS... ]</h2>
                </div>
            </div>
        );
    }

    return (
        <>
            {/* View Full Story Modal */}
            <ConfirmationModal
                isOpen={!!storyToView}
                onClose={() => setStoryToView(null)}
                onConfirm={() => setStoryToView(null)}
                title={storyToView?.title || 'Story Content'}
                confirmText="Close"
            >
                <div className="text-left max-h-96 overflow-y-auto text-gray-300 pr-2">
                    <p className="whitespace-pre-wrap">{storyToView?.content}</p>
                </div>
            </ConfirmationModal>

            {/* Warn User Modal */}
            <ConfirmationModal
                isOpen={!!storyToWarn}
                onClose={() => setStoryToWarn(null)}
                onConfirm={confirmWarn}
                title="Confirm User Warning"
                confirmText="Send Warning"
            >
                <p className="text-gray-300">
                    Are you sure you want to warn user <strong className="text-pink-400 font-mono">{storyToWarn?.author}</strong>? This will send a formal warning regarding their generated content and delete the story.
                </p>
            </ConfirmationModal>
            
            {/* Delete Story Modal */}
            <DeleteConfirmationModal
                isOpen={!!storyToDelete}
                onClose={() => setStoryToDelete(null)}
                onConfirm={confirmDelete}
                title="Confirm Deletion"
            >
                <p className="text-gray-300">
                    Are you sure you want to permanently delete the story "<strong className="text-pink-400">{storyToDelete?.title}</strong>"? This action cannot be undone.
                </p>
            </DeleteConfirmationModal>


            <div className="p-8">
                <PageHeader title="Content Moderation" subtitle="Review AI-flagged content for policy violations" />
                
                {queue.length === 0 ? (
                     <div className="flex items-center justify-center h-full min-h-[50vh]">
                        <div className="text-center">
                            <h3 className="text-2xl font-bold text-green-400 mb-4">[ QUEUE CLEAR ]</h3>
                            <p className="text-gray-500 tracking-widest">[ NO PENDING ITEMS FOR REVIEW ]</p>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                        {queue.map((story) => (
                            <Card key={story.id} title={story.flagReason}>
                                <div className="flex flex-col h-full">
                                    <h4 className="text-xl font-bold text-white font-orbitron">{story.title}</h4>
                                    <p className="text-sm text-gray-400 font-mono flex items-center mb-4">
                                        <UsersIcon className="w-4 h-4 mr-2"/>
                                        {story.author}
                                    </p>

                                    <blockquote className="my-2 p-3 bg-black/30 border-l-4 border-pink-500/50 text-gray-300 italic text-sm">
                                        "{story.flaggedSnippet}"
                                    </blockquote>
                                    
                                    <div className="mt-auto pt-4 border-t border-cyan-500/20">
                                         <div className="flex justify-between items-center mb-4">
                                            <p className="text-xs text-gray-500">Date: {story.date}</p>
                                            <button onClick={() => setStoryToView(story)} className="text-xs text-cyan-400 hover:underline">View Full Story</button>
                                         </div>
                                        <div className="flex items-center justify-end space-x-2">
                                            <button onClick={() => handleApprove(story.id)} className="px-3 py-1.5 text-sm font-bold rounded-md bg-green-600/80 hover:bg-green-500 text-white transition-all">Approve</button>
                                            <button onClick={() => setStoryToWarn(story)} className="px-3 py-1.5 text-sm font-bold rounded-md bg-yellow-600/80 hover:bg-yellow-500 text-white transition-all">Warn User</button>
                                            <button onClick={() => setStoryToDelete(story)} className="px-3 py-1.5 text-sm font-bold rounded-md bg-pink-600/80 hover:bg-pink-500 text-white transition-all">Delete</button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                )}
            </div>
        </>
    );
};

export default ModerationPage;