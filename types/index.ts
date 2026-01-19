// Re-export types from config for backward compatibility and convenience
export { type FontSize, type FontFamily } from '@/config/app.config';
import { AppConfig } from '@/config/app.config';

export interface ReaderSettings {
    wpm: number;
    fontSize: FontSize;
    fontFamily: FontFamily;
    darkMode: boolean;
    timerMinutes: number | null;
}

export interface ReaderState {
    words: string[];
    currentIndex: number;
    isPlaying: boolean;
    isPaused: boolean;
    timeRemaining: number | null; // in seconds
}

export const DEFAULT_SETTINGS: ReaderSettings = {
    wpm: AppConfig.reader.wpm.default,
    fontSize: AppConfig.ui.fontSize.default,
    fontFamily: AppConfig.ui.fontFamily.default,
    darkMode: false,
    timerMinutes: AppConfig.reader.timer.default,
};

// Re-export from config for backward compatibility
export const WPM_PRESETS = AppConfig.reader.wpm.presets.map(p => p.value);
export const MIN_WPM = AppConfig.reader.wpm.min;
export const MAX_WPM = AppConfig.reader.wpm.max;

// Import proper types
import type { FontSize, FontFamily } from '@/config/app.config';
