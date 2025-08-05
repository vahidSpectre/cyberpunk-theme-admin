import React, { useState } from 'react';
import Card from '../components/Card';
import PageHeader from '../components/PageHeader';
import FallingNumber from '../components/FallingNumber';

const SettingsPage: React.FC = () => {
    const [moderation, setModeration] = useState('strict');
    const [storyLength, setStoryLength] = useState(500);

    return (
        <div className="p-8">
            <PageHeader title="Generator Configuration" subtitle="Adjust core parameters of the story generation AI" />
            <div className="max-w-4xl mx-auto space-y-8">
                <Card title="API Settings">
                    <div className="space-y-4">
                        <div>
                            <label htmlFor="api-key" className="block text-sm font-medium text-gray-300 mb-2">Gemini API Key</label>
                            <input
                                type="text"
                                id="api-key"
                                readOnly
                                value="•••••••••••••••••••••••••••••••••••"
                                className="w-full bg-black/30 border border-cyan-500/30 rounded-lg p-3 text-gray-500 cursor-not-allowed"
                            />
                             <p className="text-xs text-gray-500 mt-1">API Key is managed via environment variables and cannot be changed here.</p>
                        </div>
                    </div>
                </Card>

                <Card title="Content Policy">
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-3">Content Moderation Level</label>
                        <div className="grid grid-cols-3 gap-4">
                           {['Lenient', 'Standard', 'Strict'].map(level => (
                                <button
                                    key={level}
                                    onClick={() => setModeration(level.toLowerCase())}
                                    className={`p-4 rounded-lg border-2 text-center transition-all ${moderation === level.toLowerCase() ? 'border-pink-500 bg-pink-500/20 text-white' : 'border-gray-700 hover:border-pink-500/50 bg-gray-900/50 text-gray-400'}`}
                                >
                                    <span className="font-bold block">{level}</span>
                                </button>
                           ))}
                        </div>
                    </div>
                </Card>

                 <Card title="Generation Parameters">
                    <div>
                        <label htmlFor="story-length" className="block text-sm font-medium text-gray-300 mb-2">Default Story Length (words)</label>
                        <div className="flex items-center space-x-4">
                           <input
                                type="range"
                                id="story-length"
                                min="100"
                                max="2000"
                                step="50"
                                value={storyLength}
                                onChange={(e) => setStoryLength(parseInt(e.target.value))}
                                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-pink-500"
                            />
                            <span className="text-pink-400 font-bold w-16 text-center">
                                <FallingNumber value={storyLength} duration={500} />
                            </span>
                        </div>
                    </div>
                </Card>

                <div className="flex justify-end">
                    <button className="px-8 py-3 bg-cyan-600 text-white font-bold rounded-lg hover:bg-cyan-500 transition-all">
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
