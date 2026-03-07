import React from 'react';
import { Search, Bell, User } from 'lucide-react';

export default function Topbar({ title, isMobile, setIsSidebarOpen }) {
    return (
        <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-xl border-b border-white/5 h-20 flex items-center justify-between px-6 transition-all duration-300">
            <div className="flex items-center gap-4">
                {isMobile && (
                    <button
                        onClick={() => setIsSidebarOpen(true)}
                        className="p-2 rounded-lg bg-white/5 text-text-muted hover:text-white hover:bg-white/10 transition-colors mr-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
                    </button>
                )}

                <h1 className="text-xl md:text-2xl font-semibold text-white tracking-tight">
                    {title}
                </h1>
            </div>

        </header>
    );
}
