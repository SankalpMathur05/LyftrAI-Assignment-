import React from 'react';

const ScraperForm = ({ url, setUrl, onScrape, loading }) => {
    return (
        <div className="w-full max-w-3xl mx-auto mb-12 animate-slide-up">
            <div className="text-center mb-10">
                <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 tracking-tight">
                    Extract data from <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-cyan-300">any website</span>
                </h1>
                <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                    Universal web scraper powered by Playwright and AI-ready extraction. Transform raw HTML into structured JSON data in seconds.
                </p>
            </div>

            <div className="glass-card p-2 rounded-2xl flex flex-col sm:flex-row gap-2 relative group focus-within:ring-2 focus-within:ring-primary-500/50 transition-all duration-500">
                <div className="flex-1 relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <svg className="h-5 w-5 text-gray-500 group-focus-within:text-primary-400 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    <input
                        type="text"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && !loading && onScrape()}
                        placeholder="Paste website URL (e.g., https://example.com)"
                        className="w-full pl-11 pr-4 py-4 bg-transparent border-none text-white placeholder-gray-500 focus:outline-none focus:ring-0 text-lg"
                        disabled={loading}
                    />
                </div>
                <button
                    onClick={onScrape}
                    disabled={loading || !url.trim()}
                    className={`
            px-8 py-3 rounded-xl font-semibold text-white shadow-lg transition-all duration-300 flex items-center justify-center gap-2 min-w-[140px]
            ${loading
                            ? 'bg-gray-700 cursor-not-allowed opacity-70'
                            : 'bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 hover:shadow-primary-500/25 hover:scale-[1.02] active:scale-[0.98]'}
          `}
                >
                    {loading ? (
                        <>
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <span>Running...</span>
                        </>
                    ) : (
                        <>
                            <span>Start Extraction</span>
                            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </>
                    )}
                </button>
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm text-gray-500">
                <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
                    <span>Playwright Engine</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
                    <span>Smart Parsing</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-purple-500 shadow-[0_0_8px_rgba(168,85,247,0.6)]"></div>
                    <span>JSON Export</span>
                </div>
            </div>
        </div>
    );
};

export default ScraperForm;
