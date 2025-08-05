import React from 'react';
import type { PlaceholderPageProps } from '../_types/pages/PlaceholderPage.types';
import PageHeader from '../components/PageHeader';

const PlaceholderPage: React.FC<PlaceholderPageProps> = ({ title }) => {
    return (
        <div className="p-8">
            <PageHeader title={title} />
            <div className="flex items-center justify-center h-full min-h-[50vh]">
                <div className="text-center">
                    <h3 className="text-2xl font-bold text-cyan-400 mb-4 animate-pulse">[ CONNECTION INTERRUPTED ]</h3>
                    <p className="text-gray-500 tracking-widest">[ CONTENT MODULE OFFLINE - PENDING DEPLOYMENT ]</p>
                </div>
            </div>
        </div>
    );
};

export default PlaceholderPage;