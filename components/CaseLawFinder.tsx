import React, { useState } from 'react';
import { CaseLaw } from '../types';
import { searchCaseLaws } from '../services/geminiService';
import { BookOpenIcon, MagnifyingGlassIcon, LinkIcon } from './icons/Icons';

const CaseLawFinder: React.FC = () => {
    const [query, setQuery] = useState('');
    const [courtFilter, setCourtFilter] = useState('');
    const [yearFilter, setYearFilter] = useState<number | ''>('');
    const [caseLaws, setCaseLaws] = useState<(Omit<CaseLaw, 'id'>)[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [hasSearched, setHasSearched] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) {
            setError('Please enter a search query.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setCaseLaws([]);
        setHasSearched(true);

        try {
            const filters = {
                court: courtFilter || undefined,
                year: yearFilter ? Number(yearFilter) : undefined,
            };
            const result = await searchCaseLaws(query, filters);
            setCaseLaws(result);
        } catch (err) {
            const userFriendlyError = "An error occurred while searching for case laws. The AI service may be temporarily unavailable. Please try again later.";
            setError(userFriendlyError);
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-glass backdrop-blur-xl p-6 sm:p-8 rounded-xl border border-white/10">
            <div className="flex items-center mb-6">
                <BookOpenIcon className="h-8 w-8 text-brand-cyan" />
                <h2 className="text-2xl sm:text-3xl font-bold ml-3 font-heading tracking-wider text-animated-gradient">Case Law Finder</h2>
            </div>
            <p className="mb-6 text-brand-light/70">
                Search for relevant Indian case laws and landmark judgments using natural language.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                     <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                         <MagnifyingGlassIcon className="h-5 w-5 text-brand-light/40" />
                    </div>
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="e.g., 'basic structure doctrine' or 'right to privacy'"
                        className="w-full h-12 p-4 pl-10 border border-white/20 rounded-lg bg-brand-blue/50 text-brand-light placeholder-brand-light/40 focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan transition duration-200"
                        disabled={isLoading}
                    />
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                        type="text"
                        value={courtFilter}
                        onChange={(e) => setCourtFilter(e.target.value)}
                        placeholder="Filter by court (e.g., Supreme Court)"
                        className="w-full p-2 border border-white/20 rounded-lg bg-brand-blue/50 text-brand-light placeholder-brand-light/40 focus:ring-2 focus:ring-brand-cyan"
                        disabled={isLoading}
                    />
                    <input
                        type="number"
                        value={yearFilter}
                        onChange={(e) => setYearFilter(e.target.value === '' ? '' : Number(e.target.value))}
                        placeholder="Filter by year (e.g., 1973)"
                        className="w-full p-2 border border-white/20 rounded-lg bg-brand-blue/50 text-brand-light placeholder-brand-light/40 focus:ring-2 focus:ring-brand-cyan"
                        disabled={isLoading}
                    />
                </div>
                
                <button
                    type="submit"
                    disabled={isLoading || !query.trim()}
                    className="w-full sm:w-auto flex items-center justify-center px-6 py-3 bg-gradient-to-r from-brand-cyan to-brand-purple text-white font-semibold rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 hover:shadow-glow-cyan disabled:from-slate-500 disabled:to-slate-600 disabled:shadow-none disabled:scale-100 disabled:cursor-not-allowed"
                >
                    {isLoading ? (
                        <>
                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            Searching...
                        </>
                    ) : 'Search Case Laws' }
                </button>
            </form>
            
            {error && <p className="mt-4 text-red-400">{error}</p>}

            <div className="mt-8 space-y-4">
                {caseLaws.length === 0 && !isLoading && hasSearched && (
                    <div className="text-center py-10 border-t border-white/10 mt-8">
                        <p className="text-brand-light/60">No case laws found. Try refining your search.</p>
                    </div>
                )}
                {caseLaws.map((caseLaw, index) => (
                    <div key={index} className="border border-white/10 rounded-lg p-4 bg-brand-blue/30">
                        <h3 className="text-xl font-bold text-brand-cyan">{caseLaw.title}</h3>
                        <div className="flex items-center text-sm text-brand-light/60 mt-1">
                            <span>{caseLaw.court}</span>
                            <span className="mx-2">&bull;</span>
                            <span>{caseLaw.year}</span>
                        </div>
                        <p className="mt-2 text-brand-light/80">{caseLaw.summary}</p>
                        <div className="mt-4 border-t border-white/10 pt-3">
                            <p className="text-sm">
                                <strong className="text-white">Related Sections: </strong>
                                <span className="text-brand-light/70">{caseLaw.related_sections}</span>
                            </p>
                             {caseLaw.pdf_link && (
                                <a href={caseLaw.pdf_link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center mt-2 text-sm text-brand-cyan hover:underline">
                                    <LinkIcon className="h-4 w-4 mr-1" />
                                    View Judgment
                                </a>
                             )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CaseLawFinder;