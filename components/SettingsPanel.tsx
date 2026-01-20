import { AppConfig } from '@/config/app.config';
import type { FontSize, FontFamily } from '@/config/app.config';
import { Moon, Sun, X } from 'lucide-react';

interface SettingsPanelProps {
    isOpen: boolean;
    onClose: () => void;
    fontSize: FontSize;
    fontFamily: FontFamily;
    darkMode: boolean;
    onFontSizeChange: (size: FontSize) => void;
    onFontFamilyChange: (family: FontFamily) => void;
    onDarkModeToggle: () => void;
}

export default function SettingsPanel({
    isOpen,
    onClose,
    fontSize,
    fontFamily,
    darkMode,
    onFontSizeChange,
    onFontFamilyChange,
    onDarkModeToggle,
}: SettingsPanelProps) {
    if (!isOpen) return null;

    return (
        <>
            {/* Backdrop - Starts below header (top-16) to keep navbar interactable */}
            <div
                className="fixed inset-x-0 top-16 bottom-0 bg-black/20 backdrop-blur-sm z-[55] cursor-default"
                onClick={(e) => {
                    e.stopPropagation();
                    onClose();
                }}
                aria-hidden="true"
            />

            {/* Settings Panel */}
            <div className="fixed top-16 right-4 w-80 bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 z-[60] p-6 space-y-6 animate-in slide-in-from-top-4 fade-in duration-200">
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                    <h3 className="font-semibold text-slate-900 dark:text-slate-100">Appearance</h3>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Font Size */}
                <div className="space-y-3">
                    <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Font Size</label>
                    <div className="grid grid-cols-4 gap-2">
                        {AppConfig.ui.fontSize.options.map((option) => (
                            <button
                                key={option.value}
                                onClick={() => onFontSizeChange(option.value)}
                                className={`h-10 rounded-lg text-sm font-medium transition-all ${fontSize === option.value
                                    ? 'bg-blue-500 text-white shadow-md shadow-blue-500/20'
                                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
                                    }`}
                            >
                                {option.label[0]}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Font Family */}
                <div className="space-y-3">
                    <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Font Style</label>
                    <div className="space-y-2">
                        {AppConfig.ui.fontFamily.options.map((option) => (
                            <button
                                key={option.value}
                                onClick={() => onFontFamilyChange(option.value)}
                                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${fontFamily === option.value
                                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 shadow-lg'
                                    : 'bg-slate-50 dark:bg-slate-800/50 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                                    }`}
                            >
                                <span className={option.className}>{option.label}</span>
                                {fontFamily === option.value && (
                                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Theme Toggle */}
                <div className="space-y-3 pt-2">
                    <label className="text-xs font-medium text-slate-500 uppercase tracking-wider">Theme</label>
                    <button
                        onClick={onDarkModeToggle}
                        className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                        <span className="flex items-center gap-3 text-slate-700 dark:text-slate-300">
                            {darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                            {darkMode ? 'Dark Mode' : 'Light Mode'}
                        </span>
                        <div className={`w-10 h-6 rounded-full relative transition-colors ${darkMode ? 'bg-blue-500' : 'bg-slate-300'}`}>
                            <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${darkMode ? 'left-5' : 'left-1'}`} />
                        </div>
                    </button>
                </div>
            </div>
        </>
    );
}
