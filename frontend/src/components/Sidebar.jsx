import React, { useState } from 'react';
import {
    LayoutDashboard,
    LineChart,
    BrainCircuit,
    Settings,
    Menu,
    ChevronLeft,
    X
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// Utility for cleaner class merging with tailwind
export function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const navigation = [
    { name: 'Overview', icon: LayoutDashboard, id: 'overview' },
    { name: 'AI Chatbot', icon: LineChart, id: 'insights' },
    { name: 'Visualisation', icon: BrainCircuit, id: 'predictions' },
];

export default function Sidebar({ activeTab, setActiveTab, isOpen, setIsOpen, isMobile }) {

    const handleNavClick = (id) => {
        setActiveTab(id);
        if (isMobile) {
            setIsOpen(false);
        }
    };

    return (
        <>
            {/* Mobile overlay */}
            {isMobile && isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm lg:hidden transition-opacity"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar container */}
            <aside
                className={cn(
                    "fixed lg:sticky top-0 left-0 z-50 h-[100dvh] flex flex-col bg-card/90 backdrop-blur-2xl border-r border-white/5 transition-all duration-300 ease-spring",
                    isOpen ? "w-64 translate-x-0" : isMobile ? "-translate-x-full w-64" : "w-20 translate-x-0"
                )}
            >
                {/* Logo area */}
                <div className="flex items-center justify-between h-20 px-4 border-b border-white/5 text-white flex-shrink-0">
                    <div className={cn("flex items-center gap-3 overflow-hidden transition-all duration-300",
                        !isOpen && !isMobile ? "w-0 opacity-0" : "w-auto opacity-100"
                    )}>
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(79,124,255,0.4)]">
                            <span className="font-bold text-white text-lg font-outfit">S</span>
                        </div>
                        <div className="whitespace-nowrap flex flex-col justify-center mt-1">
                            <span className="font-outfit font-bold text-[17px] leading-tight flex items-center gap-1.5">
                                The Skills <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Mirage</span>
                            </span>
                        </div>
                    </div>

                    {/* Mobile close button / Desktop collapse button */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="p-1.5 rounded-md hover:bg-white/10 text-text-muted hover:text-white transition-colors flex-shrink-0"
                    >
                        {isMobile ? <X size={20} /> : isOpen ? <ChevronLeft size={20} /> : <Menu size={20} />}
                    </button>
                </div>

                {/* Navigation Area */}
                <div className="flex-1 overflow-y-auto py-6 px-3 custom-scrollbar flex flex-col gap-2">
                    {navigation.map((item) => {
                        const isActive = activeTab === item.id;
                        return (
                            <button
                                key={item.name}
                                onClick={() => handleNavClick(item.id)}
                                className={cn(
                                    "flex items-center gap-3 w-full px-3 py-3 rounded-xl transition-all duration-200 group relative",
                                    isActive
                                        ? "bg-primary/10 text-primary border border-primary/20 shadow-[inset_0_0_10px_rgba(79,124,255,0.05)]"
                                        : "text-text-muted hover:bg-white/5 hover:text-text-main border border-transparent"
                                )}
                                title={!isOpen && !isMobile ? item.name : undefined}
                            >
                                {isActive && (
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full bg-primary shadow-[0_0_10px_rgba(79,124,255,0.8)]" />
                                )}

                                <item.icon
                                    size={22}
                                    className={cn(
                                        "shrink-0 transition-colors",
                                        isActive ? "text-primary filter drop-shadow-[0_0_5px_rgba(79,124,255,0.5)]" : "text-text-muted group-hover:text-text-main"
                                    )}
                                />

                                <span className={cn(
                                    "font-medium whitespace-nowrap transition-all duration-300",
                                    !isOpen && !isMobile ? "w-0 opacity-0 hidden" : "w-auto opacity-100 block"
                                )}>
                                    {item.name}
                                </span>
                            </button>
                        );
                    })}
                </div>
            </aside>
        </>
    );
}
