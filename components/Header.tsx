import { useState } from 'react';
import { AppConfig } from '@/config/app.config';
import type { FontSize, FontFamily } from '@/config/app.config';
import { BookOpen, Settings, Moon, Sun, Monitor, X } from 'lucide-react';

interface HeaderProps {
    onToggleSettings: () => void;
}

export default function Header({
    onToggleSettings,
}: HeaderProps) {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo / Title */}
                <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-orange-500 text-white shadow-lg shadow-blue-500/20">
                        <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                        <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-orange-500 bg-clip-text text-transparent">
                            RSVP Reader
                        </h1>
                    </div>
                </div>

                {/* Appearance Menu Toggle */}
                <button
                    onClick={onToggleSettings}
                    className="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                    aria-label="Appearance settings"
                >
                    <Settings className="w-5 h-5" />
                </button>
            </div>
        </header>
    );
}
