import React, { useState, useMemo } from 'react';
import { constitutionOfIndia } from '../data/constitutionOfIndia';
import { LibraryIcon, MagnifyingGlassIcon } from './icons/Icons';
import { ConstitutionArticle } from '../types';

const ConstitutionExplorer: React.FC = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedArticle, setExpandedArticle] = useState<string | null>(null);

    const filteredArticles = useMemo(() => {
        if (!searchTerm) {
            return constitutionOfIndia;
        }
        const lowercasedFilter = searchTerm.toLowerCase();
        return constitutionOfIndia.filter(
            (article) =>
                article.title.toLowerCase().includes(lowercasedFilter) ||
                article.description.toLowerCase().includes(lowercasedFilter) ||
                article.id.toLowerCase().includes(lowercasedFilter)
        );
    }, [searchTerm]);
    
    const handleToggleArticle = (id: string) => {
        setExpandedArticle(expandedArticle === id ? null : id);
    };

    return (
        <div className="bg-glass backdrop-blur-xl p-6 sm:p-8 rounded-xl border border-white/10">
            <div className="flex items-center mb-6">
                <LibraryIcon className="h-8 w-8 text-brand-cyan" />
                <h2 className="text-2xl sm:text-3xl font-bold ml-3 font-heading tracking-wider text-animated-gradient">Constitution of India Explorer</h2>
            </div>
            <p className="mb-6 text-brand-light/70">
                Browse and search through the articles of the Indian Constitution.
            </p>

            <div className="relative mb-6">
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                     <MagnifyingGlassIcon className="h-5 w-5 text-brand-light/40" />
                </div>
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search by article number or keyword (e.g., Article 14, equality)"
                    className="w-full h-12 p-4 pl-10 border border-white/20 rounded-lg bg-brand-blue/50 text-brand-light placeholder-brand-light/40 focus:ring-2 focus:ring-brand-cyan focus:border-brand-cyan transition duration-200"
                />
            </div>

            <div className="space-y-2 max-h-[calc(100vh-24rem)] overflow-y-auto pr-2">
                {filteredArticles.length > 0 ? (
                    filteredArticles.map((article) => (
                        <div key={article.id} className="border-b border-white/10 last:border-b-0">
                            <button
                                onClick={() => handleToggleArticle(article.id)}
                                className="w-full flex justify-between items-center p-4 text-left hover:bg-white/5 rounded-lg transition-colors duration-200"
                                aria-expanded={expandedArticle === article.id}
                            >
                                <span className="font-semibold text-brand-light">{article.id}: {article.title}</span>
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={`w-5 h-5 text-brand-light/70 transition-transform duration-300 ${expandedArticle === article.id ? 'transform rotate-180' : ''}`}>
                                  <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                                </svg>
                            </button>
                            {expandedArticle === article.id && (
                                <div className="p-4 bg-brand-blue/20 rounded-b-lg">
                                    <p className="text-brand-light/80 whitespace-pre-line">{article.description}</p>
                                </div>
                            )}
                        </div>
                    ))
                ) : (
                    <div className="text-center py-10">
                        <p className="text-brand-light/60">No articles found matching your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ConstitutionExplorer;
