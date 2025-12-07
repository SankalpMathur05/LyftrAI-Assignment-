import React, { useState } from 'react';

const ResultsViewer = ({ result, onDownload }) => {
    const [activeTab, setActiveTab] = useState('overview');
    const [expandedSections, setExpandedSections] = useState(new Set());

    const toggleSection = (sectionId) => {
        const newExpanded = new Set(expandedSections);
        if (newExpanded.has(sectionId)) {
            newExpanded.delete(sectionId);
        } else {
            newExpanded.add(sectionId);
        }
        setExpandedSections(newExpanded);
    };

    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'sections', label: `Sections (${result.sections.length})` },
        { id: 'json', label: 'Raw JSON' },
    ];

    return (
        <div className="glass-card rounded-2xl overflow-hidden animate-fade-in border border-white/10">
            <div className="border-b border-white/10 bg-black/20 backdrop-blur-sm p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex gap-2 bg-black/40 p-1 rounded-lg">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`
                px-4 py-2 rounded-md text-sm font-medium transition-all
                ${activeTab === tab.id
                                    ? 'bg-gray-800 text-white shadow-lg'
                                    : 'text-gray-400 hover:text-white hover:bg-white/5'}
              `}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <button
                    onClick={onDownload}
                    className="flex items-center gap-2 px-4 py-2 bg-primary-600/20 hover:bg-primary-600/30 text-primary-400 border border-primary-500/30 rounded-lg text-sm font-medium transition-colors"
                >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                    </svg>
                    Download JSON
                </button>
            </div>

            <div className="p-6">
                {/* OVERVIEW TAB */}
                {activeTab === 'overview' && (
                    <div className="space-y-6 animate-fade-in">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Metadata Card */}
                            <div className="bg-white/5 rounded-xl p-5 border border-white/5">
                                <h3 className="text-lg font-display font-bold text-white mb-4 flex items-center gap-2">
                                    <svg className="w-5 h-5 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    Metadata
                                </h3>
                                <div className="space-y-3 text-sm">
                                    <div className="flex flex-col gap-1">
                                        <span className="text-gray-500 uppercase text-xs font-semibold tracking-wider">Page Title</span>
                                        <span className="text-gray-200 font-medium">{result.meta.title || 'N/A'}</span>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-gray-500 uppercase text-xs font-semibold tracking-wider">Description</span>
                                        <span className="text-gray-300 leading-relaxed">{result.meta.description || 'N/A'}</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 pt-2">
                                        <div className="flex flex-col gap-1">
                                            <span className="text-gray-500 uppercase text-xs font-semibold tracking-wider">Language</span>
                                            <span className="text-gray-200 font-medium uppercase">{result.meta.language}</span>
                                        </div>
                                        <div className="flex flex-col gap-1">
                                            <span className="text-gray-500 uppercase text-xs font-semibold tracking-wider">Scraped At</span>
                                            <span className="text-gray-200 font-medium">{new Date(result.scrapedAt).toLocaleTimeString()}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Stats Card */}
                            {result.interactions && (
                                <div className="bg-white/5 rounded-xl p-5 border border-white/5">
                                    <h3 className="text-lg font-display font-bold text-white mb-4 flex items-center gap-2">
                                        <svg className="w-5 h-5 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                        </svg>
                                        Interaction Stats
                                    </h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-3 bg-white/5 rounded-lg text-center">
                                            <div className="text-2xl font-bold text-white mb-1">{result.interactions.clicks.length}</div>
                                            <div className="text-xs text-gray-500 uppercase tracking-wider">Clicks</div>
                                        </div>
                                        <div className="p-3 bg-white/5 rounded-lg text-center">
                                            <div className="text-2xl font-bold text-white mb-1">{result.interactions.scrolls}</div>
                                            <div className="text-xs text-gray-500 uppercase tracking-wider">Scrolls</div>
                                        </div>
                                        <div className="p-3 bg-white/5 rounded-lg text-center col-span-2">
                                            <div className="text-2xl font-bold text-white mb-1">{result.interactions.pages.length}</div>
                                            <div className="text-xs text-gray-500 uppercase tracking-wider">Pages Visited</div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Error Display */}
                        {result.errors && result.errors.length > 0 && (
                            <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4">
                                <h3 className="text-red-400 font-semibold mb-2 flex items-center gap-2">
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                    </svg>
                                    Errors Detected
                                </h3>
                                <ul className="space-y-2">
                                    {result.errors.map((err, idx) => (
                                        <li key={idx} className="text-sm text-red-200/80 bg-red-500/5 px-3 py-2 rounded">
                                            <span className="font-bold text-red-300 mr-2 uppercase text-xs">{err.phase}</span>
                                            {err.message}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                )}

                {/* SECTIONS TAB */}
                {activeTab === 'sections' && (
                    <div className="space-y-4 animate-fade-in">
                        {result.sections.map((section) => (
                            <div key={section.id} className="bg-white/5 rounded-xl border border-white/5 overflow-hidden transition-all hover:bg-white/[0.07]">
                                <button
                                    className="w-full p-4 flex justify-between items-center text-left"
                                    onClick={() => toggleSection(section.id)}
                                >
                                    <div className="flex items-center gap-3">
                                        <span className="px-2.5 py-1 bg-primary-500/20 text-primary-300 border border-primary-500/20 text-xs font-bold rounded-md uppercase tracking-wider">
                                            {section.type}
                                        </span>
                                        <span className="font-semibold text-gray-200 truncate max-w-sm md:max-w-xl">{section.label}</span>
                                    </div>
                                    <svg
                                        className={`w-5 h-5 text-gray-500 transition-transform duration-200 ${expandedSections.has(section.id) ? 'rotate-180' : ''}`}
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </button>

                                {expandedSections.has(section.id) && (
                                    <div className="p-5 bg-black/20 border-t border-white/5 space-y-6">
                                        {/* Content Preview */}
                                        {section.content.text && (
                                            <div>
                                                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Content</h4>
                                                <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap max-h-60 overflow-y-auto custom-scrollbar p-3 bg-black/30 rounded-lg border border-white/5">
                                                    {section.content.text}
                                                </p>
                                            </div>
                                        )}

                                        {/* Links Grid */}
                                        {section.content.links.length > 0 && (
                                            <div>
                                                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Links ({section.content.links.length})</h4>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-40 overflow-y-auto custom-scrollbar">
                                                    {section.content.links.map((link, idx) => (
                                                        <a
                                                            key={idx}
                                                            href={link.href}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="flex items-center gap-2 text-xs text-primary-400 bg-primary-500/5 hover:bg-primary-500/10 px-3 py-2 rounded transition-colors truncate"
                                                        >
                                                            <svg className="w-3 h-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                            </svg>
                                                            <span className="truncate">{link.text || link.href}</span>
                                                        </a>
                                                    ))}
                                                </div>
                                            </div>
                                        )}

                                        {/* Images Grid */}
                                        {section.content.images.length > 0 && (
                                            <div className="mt-4">
                                                <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Images ({section.content.images.length})</h4>
                                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 max-h-40 overflow-y-auto custom-scrollbar">
                                                    {section.content.images.map((img, idx) => (
                                                        <a key={idx} href={img.src} target="_blank" rel="noopener noreferrer" className="block group relative aspect-video bg-black/50 rounded overflow-hidden">
                                                            <img src={img.src} alt={img.alt || 'Scraped image'} className="w-full h-full object-cover group-hover:opacity-75 transition-opacity" />
                                                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                                                <svg className="w-6 h-6 text-white drop-shadow-md" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                                                </svg>
                                                            </div>
                                                        </a>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}

                {/* JSON TAB */}
                {activeTab === 'json' && (
                    <div className="animate-fade-in relative">
                        <pre className="bg-black/50 p-4 rounded-xl border border-white/5 text-xs text-blue-200 font-mono overflow-auto max-h-[600px] custom-scrollbar selection:bg-primary-500/30">
                            {JSON.stringify(result, null, 2)}
                        </pre>
                        <button
                            onClick={() => { navigator.clipboard.writeText(JSON.stringify(result, null, 2)) }}
                            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-md text-gray-300 transition-colors"
                            title="Copy to Clipboard"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                            </svg>
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ResultsViewer;
