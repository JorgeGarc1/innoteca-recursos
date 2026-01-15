
import React from 'react';
import { GlossaryHeader } from '../components/GlossaryHeader';
import { CategoryGrid } from '../components/CategoryGrid';
import glossaryData from '../data/glossary.json';

export const GlossaryPage = () => {
    return (
        <div className="min-h-screen bg-white font-sans text-startup-text">
            <GlossaryHeader />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <CategoryGrid categories={glossaryData} />
            </main>
        </div>
    );
};
