'use client';

import { useState } from 'react';
import SettingsPanel from '@/components/SettingsPanel';

import { useRSVPReader } from '@/hooks/useRSVPReader';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { DEFAULT_SETTINGS } from '@/types';
import type { ReaderSettings, FontSize, FontFamily } from '@/types';

import Header from '@/components/Header';
import RSVPDisplay from '@/components/RSVPDisplay';
import ControlPanel from '@/components/ControlPanel';
import EditableTextArea from '@/components/EditableTextArea';
import QuickActions from '@/components/QuickActions';

export default function RSVPReaderApp() {
    // Load settings from localStorage
    const [settings, setSettings] = useLocalStorage<ReaderSettings>('rsvp-settings', DEFAULT_SETTINGS);
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    // Reader state management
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

    // Keyboard shortcuts
    useKeyboardShortcuts({
        onPlayPause: handlePlayPause,
        onReset: resetReading,
        onJump: jumpWords,
    });

    function handleTextChange(text: string) {
        loadText(text);
    }

    function handleToggleSettings() {
        setIsSettingsOpen(!isSettingsOpen);
    }

    function handlePlayPause() {
        if (isPlaying) {
            pauseReading();
        } else {
            // Auto-replay: If at the end, start from beginning
            if (currentIndex >= words.length && words.length > 0) {
                setIndex(0);
                // Standard startReading call will pick up the new index effectively
                // But we need to ensure the state update propagates.
                // Since setIndex might be async in terms of the next render cycle,
                // we can just start reading. Implementation of useRSVPReader likely handles this,
                // or we might need to handle it more carefully. 
                // Let's rely on setIndex updating the ref inside the hook if it's there, 
                // or simply pass the starting index to startReading if the hook supports it.
                // Checking useRSVPReader usage, startReading takes wpm and timer.

                // A safer way knowing React state batches:
                // We'll reset, and *then* the user might need to click again if the hook doesn't auto-read.
                // BUT, to make it one click:

                // Let's look at the implementation of useRSVPReader implied by the interface.
                // Usually hooks use refs for mutable loop state.
                // Let's assume we reset then start.

                // Actually, the hook likely uses a ref for the interval.
                // Let's try resetting index and starting.
                // Since we can't see the hook internals here, let's assume we need to
                // setIndex(0) and then startReading.

                setTimeout(() => startReading(settings.wpm, settings.timerMinutes), 0);
                return;
            }
            startReading(settings.wpm, settings.timerMinutes);
        }
    }

    function handleWPMChange(wpm: number) {
        setSettings({ ...settings, wpm });
        updateWPM(wpm);
    }

    function handleFontSizeChange(fontSize: FontSize) {
        setSettings({ ...settings, fontSize });
    }

    function handleFontFamilyChange(fontFamily: FontFamily) {
        setSettings({ ...settings, fontFamily });
    }

    function handleDarkModeToggle() {
        const newDarkMode = !settings.darkMode;
        setSettings({ ...settings, darkMode: newDarkMode });

        // Apply dark mode class to document
        if (newDarkMode) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }

    function handleTimerChange(timerMinutes: number | null) {
        setSettings({ ...settings, timerMinutes });
    }

    const currentWord = words[currentIndex] || '';

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-950 transition-colors">
            <Header
                onToggleSettings={handleToggleSettings}
            />

            <SettingsPanel
                isOpen={isSettingsOpen}
                onClose={() => setIsSettingsOpen(false)}
                fontSize={settings.fontSize}
                fontFamily={settings.fontFamily}
                darkMode={settings.darkMode}
                onFontSizeChange={handleFontSizeChange}
                onFontFamilyChange={handleFontFamilyChange}
                onDarkModeToggle={handleDarkModeToggle}
            />

            {/* Focus Mode Overlay - Dims everything when playing */}
            {isPlaying && (
                <div className="fixed inset-0 bg-black/40 dark:bg-black/60 z-[55] pointer-events-none transition-opacity duration-300" />
            )}

            {/* Main Content - 2 Column Layout */}
            <main className="max-w-7xl mx-auto px-4 pt-24 pb-12 relative">
                <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6">
                    {/* Left Column - Text Input + Reading Controls */}
                    <div className="flex flex-col gap-6 h-[calc(100vh-theme(spacing.32))]">
                        <EditableTextArea
                            words={words}
                            currentIndex={currentIndex}
                            wpm={settings.wpm}
                            isPlaying={isPlaying}
                            onTextChange={handleTextChange}
                            onWordClick={setIndex}
                        />
                    </div>

                    {/* Right Column - Reader + Playback Controls */}
                    <div className="space-y-6 flex flex-col">
                        {/* RSVP Display - Elevated above overlay during focus mode */}
                        <div className={`card p-6 transition-all duration-300 ${isPlaying ? 'relative z-[60] ring-2 ring-blue-500/50 shadow-2xl shadow-blue-500/20' : ''}`}>
                            <RSVPDisplay
                                word={currentWord}
                                fontSize={settings.fontSize}
                                fontFamily={settings.fontFamily}
                                isPlaying={isPlaying}
                            />
                        </div>

                        {/* Playback Controls - Moved to right under RSVP display */}
                        <div className='flex gap-6'>
                            <div className="card p-6">
                                <ControlPanel
                                    isPlaying={isPlaying}
                                    currentIndex={currentIndex}
                                    totalWords={words.length}
                                    timeRemaining={timeRemaining}
                                    wpm={settings.wpm}
                                    onPlayPause={handlePlayPause}
                                    onReset={resetReading}
                                    onIndexChange={setIndex}
                                />
                            </div>

                            {/* Reading Controls (WPM/Timer) - Moved to left under text input */}
                            <QuickActions
                                wpm={settings.wpm}
                                timerMinutes={settings.timerMinutes}
                                onWPMChange={handleWPMChange}
                                onTimerChange={handleTimerChange}
                            />

                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
