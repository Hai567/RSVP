import { useState, useEffect, useRef, useCallback } from 'react';
import { calculateInterval } from '@/lib/textProcessor';
import type { ReaderState } from '@/types';

export function useRSVPReader() {
    const [state, setState] = useState<ReaderState>({
        words: [],
        currentIndex: 0,
        isPlaying: false,
        isPaused: false,
        timeRemaining: null,
    });

    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const timerRef = useRef<NodeJS.Timeout | null>(null);

    /**
     * Load text and prepare for reading
     */
    const loadText = useCallback((text: string) => {
        const words = text
            .trim()
            .replace(/\s+/g, ' ')
            .split(' ')
            .filter(w => w.length > 0);

        setState(prev => ({
            ...prev,
            words,
            currentIndex: 0,
            isPlaying: false,
            isPaused: false,
        }));

        // Clean up any existing intervals
        if (intervalRef.current) clearInterval(intervalRef.current);
        if (timerRef.current) clearInterval(timerRef.current);
    }, []);

    /**
     * Start or resume reading
     */
    const startReading = useCallback((wpm: number, timerMinutes: number | null = null) => {
        if (state.words.length === 0) return;

        // If at the end (or on the last word), reset to beginning
        if (state.currentIndex >= state.words.length - 1) {
            setState(prev => ({ ...prev, currentIndex: 0 }));
        }

        setState(prev => ({
            ...prev,
            isPlaying: true,
            isPaused: false,
            timeRemaining: timerMinutes ? timerMinutes * 60 : null,
        }));

        const interval = calculateInterval(wpm);

        intervalRef.current = setInterval(() => {
            setState(prev => {
                if (prev.currentIndex >= prev.words.length - 1) {
                    // Reached the end
                    if (intervalRef.current) clearInterval(intervalRef.current);
                    if (timerRef.current) clearInterval(timerRef.current);
                    return {
                        ...prev,
                        isPlaying: false,
                        currentIndex: prev.words.length - 1,
                    };
                }
                return {
                    ...prev,
                    currentIndex: prev.currentIndex + 1,
                };
            });
        }, interval);

        // Set up timer countdown if enabled
        if (timerMinutes) {
            timerRef.current = setInterval(() => {
                setState(prev => {
                    if (prev.timeRemaining === null || prev.timeRemaining <= 1) {
                        // Timer expired
                        if (intervalRef.current) clearInterval(intervalRef.current);
                        if (timerRef.current) clearInterval(timerRef.current);
                        return {
                            ...prev,
                            isPlaying: false,
                            isPaused: true,
                            timeRemaining: 0,
                        };
                    }
                    return {
                        ...prev,
                        timeRemaining: prev.timeRemaining - 1,
                    };
                });
            }, 1000);
        }
    }, [state.words.length, state.currentIndex]);

    /**
     * Pause reading
     */
    const pauseReading = useCallback(() => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        if (timerRef.current) clearInterval(timerRef.current);

        setState(prev => ({
            ...prev,
            isPlaying: false,
            isPaused: true,
        }));
    }, []);

    /**
     * Reset reading to beginning
     */
    const resetReading = useCallback(() => {
        if (intervalRef.current) clearInterval(intervalRef.current);
        if (timerRef.current) clearInterval(timerRef.current);

        setState(prev => ({
            ...prev,
            currentIndex: 0,
            isPlaying: false,
            isPaused: false,
            timeRemaining: null,
        }));
    }, []);

    /**
     * Jump forward or backward by N words
     */
    const jumpWords = useCallback((offset: number) => {
        setState(prev => {
            const newIndex = Math.min(
                Math.max(0, prev.currentIndex + offset),
                prev.words.length - 1
            );
            return {
                ...prev,
                currentIndex: newIndex,
            };
        });
    }, []);

    /**
     * Update WPM while playing
     */
    const updateWPM = useCallback((wpm: number) => {
        if (state.isPlaying && intervalRef.current) {
            clearInterval(intervalRef.current);
            const interval = calculateInterval(wpm);

            intervalRef.current = setInterval(() => {
                setState(prev => {
                    if (prev.currentIndex >= prev.words.length - 1) {
                        if (intervalRef.current) clearInterval(intervalRef.current);
                        return {
                            ...prev,
                            isPlaying: false,
                            currentIndex: prev.words.length - 1,
                        };
                    }
                    return {
                        ...prev,
                        currentIndex: prev.currentIndex + 1,
                    };
                });
            }, interval);
        }
    }, [state.isPlaying]);

    /**
     * Set current word index directly (for slider control)
     */
    const setIndex = useCallback((index: number) => {
        setState(prev => ({
            ...prev,
            currentIndex: Math.min(Math.max(0, index), prev.words.length - 1),
        }));
    }, []);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (intervalRef.current) clearInterval(intervalRef.current);
            if (timerRef.current) clearInterval(timerRef.current);
        };
    }, []);

    return {
        ...state,
        loadText,
        startReading,
        pauseReading,
        resetReading,
        jumpWords,
        updateWPM,
        setIndex,
    };
}
