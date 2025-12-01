import React, { useState } from 'react';
import { rightsGuidesData } from '../data/rightsGuidesData';
import { ShieldCheckIcon } from './icons/Icons';
import { RightsGuide } from '../types';

const RightsGuides: React.FC = () => {
    const [selectedGuide, setSelectedGuide] = useState<RightsGuide>(rightsGuidesData[0]);

    return (
        <div className="bg-glass backdrop-blur-xl p-6 sm:p-8 rounded-xl border border-white/10">
            <div className="flex items-center mb-6">
                <ShieldCheckIcon className="h-8 w-8 text-brand-cyan" />
                <h2 className="text-2xl sm:text-3xl font-bold ml-3 font-heading tracking-wider text-animated-gradient">Know Your Rights</h2>
            </div>
            <p className="mb-8 text-brand-light/70">
                Empower yourself with knowledge. These guides provide clear, easy-to-understand information on your essential rights as a citizen of India.
            </p>

            <div className="flex flex-col md:flex-row gap-8">
                {/* Guide Selection Sidebar */}
                <aside className="md:w-1/3 lg:w-1/4">
                    <nav className="space-y-2">
                        {rightsGuidesData.map((guide) => {
                            const isActive = selectedGuide.id === guide.id;
                            return (
                                <button
                                    key={guide.id}
                                    onClick={() => setSelectedGuide(guide)}
                                    className={`w-full flex items-center p-3 rounded-lg text-left transition-all duration-200 relative group ${
                                        isActive
                                            ? 'bg-white/10 text-white font-semibold'
                                            : 'text-brand-light/70 hover:bg-white/5 hover:text-white'
                                    }`}
                                >
                                    {isActive && <div className="absolute left-0 top-2 bottom-2 w-1 bg-brand-cyan rounded-r-full shadow-glow-cyan"></div>}
                                    <guide.icon className={`h-6 w-6 mr-3 flex-shrink-0 ${isActive ? 'text-brand-cyan' : 'text-brand-light/60 group-hover:text-white'}`} />
                                    <span>{guide.title}</span>
                                </button>
                            );
                        })}
                    </nav>
                </aside>

                {/* Guide Content */}
                <main className="md:w-2/3 lg:w-3/4 md:border-l md:border-white/10 md:pl-8">
                    <article className="max-w-none h-[calc(100vh-28rem)] overflow-y-auto pr-2">
                        <h3 className="text-2xl font-bold text-brand-cyan mb-4">{selectedGuide.title}</h3>
                        {selectedGuide.content.map((section, index) => (
                            <section key={index} className="mb-6">
                                <h4 className="text-xl font-semibold text-white mb-2">{section.heading}</h4>
                                <p className="text-brand-light/80 whitespace-pre-line leading-relaxed">{section.text}</p>
                            </section>
                        ))}
                    </article>
                </main>
            </div>
        </div>
    );
};

export default RightsGuides;
