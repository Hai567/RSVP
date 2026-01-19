'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useRSVPReader } from '@/hooks/useRSVPReader';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import RSVPDisplay from '@/components/RSVPDisplay';
import ControlPanel from '@/components/ControlPanel';
import Header from '@/components/Header';
import EditableTextArea from '@/components/EditableTextArea';
import QuickActions from '@/components/QuickActions';
import { DEFAULT_SETTINGS, WPM_PRESETS } from '@/types';
import type { ReaderSettings } from '@/types';
import { BookOpen, GripVertical } from 'lucide-react';

export default function Home() {
    // Settings with LocalStorage persistence
    const [settings, setSettings] = useLocalStorage<ReaderSettings>(
        'rsvp-settings',
        DEFAULT_SETTINGS
    );

    // Layout state for resizable columns
    const [leftPanelWidth, setLeftPanelWidth] = useState(40); // Initial 40% width
    const isResizingRef = useRef(false);
    const containerRef = useRef<HTMLDivElement>(null);

    // RSVP Reader state and controls
    const {
        words,
        currentIndex,
        isPlaying,
        timeRemaining,
        loadText,
        startReading,
        pauseReading,
        resetReading,
        jumpWords,
        updateWPM,
        setIndex,
    } = useRSVPReader();

    // Dark mode effect
    useEffect(() => {
        if (settings.darkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [settings.darkMode]);

    // Update WPM dynamically while playing
    useEffect(() => {
        if (isPlaying) {
            updateWPM(settings.wpm);
        }
    }, [settings.wpm, isPlaying, updateWPM]);

    // Resizing Logic
    const startResizing = useCallback(() => {
        isResizingRef.current = true;
        document.body.style.cursor = 'col-resize';
        document.body.style.userSelect = 'none'; // Prevent selection while dragging
    }, []);

    const stopResizing = useCallback(() => {
        isResizingRef.current = false;
        document.body.style.cursor = '';
        document.body.style.userSelect = '';
    }, []);

    const resize = useCallback((e: MouseEvent) => {
        if (isResizingRef.current && containerRef.current) {
            const containerRect = containerRef.current.getBoundingClientRect();
            const newWidth = ((e.clientX - containerRect.left) / containerRect.width) * 100;
            // Limit resizing between 20% and 80%
            if (newWidth >= 20 && newWidth <= 80) {
                setLeftPanelWidth(newWidth);
            }
        }
    }, []);

    useEffect(() => {
        window.addEventListener('mousemove', resize);
        window.addEventListener('mouseup', stopResizing);
        return () => {
            window.removeEventListener('mousemove', resize);
            window.removeEventListener('mouseup', stopResizing);
        };
    }, [resize, stopResizing]);

    // Handlers
    const handlePlayPause = () => {
        if (isPlaying) {
            pauseReading();
        } else {
            // If at the end, restart from beginning
            if (currentIndex >= words.length - 1) {
                resetReading();
                setTimeout(() => startReading(settings.wpm, settings.timerMinutes), 50);
            } else {
                startReading(settings.wpm, settings.timerMinutes);
            }
        }
    };

    const handleIndexChange = (index: number) => {
        setIndex(index);
    };

    const handleJump = (offset: number) => {
        jumpWords(offset);
    };

    const handleWPMChange = (wpm: number) => {
        setSettings({ ...settings, wpm });
    };

    const handleDarkModeToggle = () => {
        setSettings({ ...settings, darkMode: !settings.darkMode });
    };

    // Keyboard shortcuts
    useKeyboardShortcuts(
        {
            onPlayPause: handlePlayPause,
            onReset: resetReading,
            onJump: handleJump,
            onSpeedPresets: {
                1: () => handleWPMChange(WPM_PRESETS[0]),
                2: () => handleWPMChange(WPM_PRESETS[1]),
                3: () => handleWPMChange(WPM_PRESETS[2]),
                4: () => handleWPMChange(WPM_PRESETS[3]),
            },
        },
        words.length > 0
    );

    const currentWord = words[currentIndex] || '';
    const hasText = words.length > 0;

    return (
        <main className="min-h-screen pt-20 pb-8 px-4 md:px-8 lg:px-12 flex flex-col h-screen">
            <div className={`transition-opacity duration-500 ${isPlaying ? 'opacity-20 pointer-events-none' : 'opacity-100'}`}>
                <Header
                    fontSize={settings.fontSize}
                    fontFamily={settings.fontFamily}
                    darkMode={settings.darkMode}
                    onFontSizeChange={(fontSize) => setSettings({ ...settings, fontSize })}
                    onFontFamilyChange={(fontFamily) => setSettings({ ...settings, fontFamily })}
                    onDarkModeToggle={handleDarkModeToggle}
                />
            </div>

            <div className="flex-1 max-w-7xl mx-auto w-full min-h-0 flex flex-col">
                {/* Main Container - Resizable Flex on Desktops, Stacked on Mobile */}
                <div
                    ref={containerRef}
                    className="flex flex-col lg:flex-row gap-6 h-full"
                >
                    {/* Left Column - Setup & Input */}
                    <div
                        className={`flex flex-col gap-6 h-full overflow-hidden min-h-[400px] lg:min-h-0 transition-opacity duration-500 ${isPlaying ? 'opacity-20 pointer-events-none' : 'opacity-100'
                            }`}
                        style={{ flexBasis: `${leftPanelWidth}%` }}
                    >
                        {/* 1. Editable Text Area (Flexible Height) */}
                        <div className="flex-1 min-h-0">
                            <EditableTextArea
                                words={words}
                                currentIndex={currentIndex}
                                wpm={settings.wpm}
                                isPlaying={isPlaying}
                                onTextChange={loadText}
                                onWordClick={handleIndexChange}
                            />
                        </div>

                        {/* 2. Quick Actions (Fixed Height) */}
                        <div className="flex-shrink-0">
                            <QuickActions
                                wpm={settings.wpm}
                                timerMinutes={settings.timerMinutes}
                                onWPMChange={handleWPMChange}
                                onTimerChange={(timerMinutes) => setSettings({ ...settings, timerMinutes })}
                            />
                        </div>
                    </div>

                    {/* Resizer Handle (Desktop Only) */}
                    <div
                        className={`hidden lg:flex flex-col justify-center items-center w-4 -mx-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 cursor-col-resize transition-all duration-500 rounded z-10 select-none group ${isPlaying ? 'opacity-20 pointer-events-none' : 'opacity-100'
                            }`}
                        onMouseDown={startResizing}
                    >
                        <div className="w-1 h-12 rounded-full bg-slate-200 dark:bg-slate-700 group-hover:bg-blue-400 dark:group-hover:bg-blue-500 transition-colors flex items-center justify-center">
                            <GripVertical className="w-3 h-3 text-slate-400 dark:text-slate-500 group-hover:text-white" />
                        </div>
                    </div>

                    {/* Right Column - Reading Display */}
                    <div className="flex flex-col gap-6 h-full justify-center flex-1 min-w-0">
                        {hasText ? (
                            <>
                                {/* RSVP Display (Main Focus) */}
                                <div className="card-elevated p-8 md:p-16 flex items-center justify-center min-h-[300px] w-full">
                                    <RSVPDisplay
                                        word={currentWord}
                                        fontSize={settings.fontSize}
                                        fontFamily={settings.fontFamily}
                                        isPlaying={isPlaying}
                                    />
                                </div>

                                {/* Controls */}
                                <ControlPanel
                                    isPlaying={isPlaying}
                                    currentIndex={currentIndex}
                                    totalWords={words.length}
                                    timeRemaining={timeRemaining}
                                    wpm={settings.wpm}
                                    onPlayPause={handlePlayPause}
                                    onReset={resetReading}
                                    onIndexChange={handleIndexChange}
                                />
                            </>
                        ) : (
                            <div className="card border-dashed p-12 md:p-16 text-center h-full flex flex-col items-center justify-center">
                                <div className="max-w-md mx-auto space-y-4">
                                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-slate-100 dark:bg-slate-800 mb-4 animate-pulse">
                                        <BookOpen className="w-10 h-10 text-slate-400 dark:text-slate-500" />
                                    </div>
                                    <h3 className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 bg-clip-text text-transparent">
                                        Ready to Read?
                                    </h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                                        Paste your text in the <strong>left panel</strong> to start training.
                                        Check the header for formatting options.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <footer className={`text-center text-xs text-slate-400 dark:text-slate-500 mt-4 pb-2 transition-opacity duration-500 ${isPlaying ? 'opacity-20' : 'opacity-100'}`}>
                    <p>RSVP Reader • Phase 1 MVP</p>
                </footer>
            </div>
        </main>
    );
}
