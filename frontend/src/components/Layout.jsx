import React from 'react';

const Layout = ({ children }) => {
    return (
        <div className="min-h-screen bg-dark-bg text-gray-100 flex flex-col font-sans selection:bg-primary-500/30">
            {/* Background Ambience */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl -translate-y-1/2" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl translate-y-1/2" />
            </div>

            <header className="sticky top-0 z-50 glass border-b border-white/5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <span className="font-display font-bold text-xl tracking-tight text-white/90">
                            Lyftr<span className="text-primary-400">AI</span>
                        </span>
                    </div>

                    <nav className="flex items-center gap-6 text-sm font-medium text-gray-400">
                        <a
                            href="https://github.com/LakshaySharma10/Universal-Web-Scraper"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-all border border-white/5 hover:border-white/10"
                        >
                            GitHub
                        </a>
                    </nav>
                </div>
            </header>

            <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10 w-full max-w-7xl">
                {children}
            </main>

            <footer className="border-t border-white/5 bg-black/20 backdrop-blur-sm mt-auto">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <p className="text-gray-500 text-sm">
                            © {new Date().getFullYear()} Lyftr AI. <span className="hidden sm:inline">Universal Website Scraper.</span>
                        </p>
                        <div className="flex gap-4 text-gray-500">
                            <span className="text-xs px-2 py-1 rounded bg-white/5 border border-white/5">v1.0.0</span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
