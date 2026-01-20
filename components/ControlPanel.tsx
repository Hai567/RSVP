import { Play, Pause, RotateCcw } from 'lucide-react';
import { formatTime } from '@/lib/textProcessor';
import { calculateReadingTime, formatReadingTime } from '@/utils/timeEstimator';

interface ControlPanelProps {
    isPlaying: boolean;
    currentIndex: number;
    totalWords: number;
    timeRemaining: number | null;
    wpm: number;
    onPlayPause: () => void;
    onReset: () => void;
    onIndexChange: (index: number) => void;
}

export default function ControlPanel({
    isPlaying,
    currentIndex,
    totalWords,
    timeRemaining,
    wpm,
    onPlayPause,
    onReset,
    onIndexChange,
}: ControlPanelProps) {
    const progress = totalWords > 0 ? (currentIndex / totalWords) * 100 : 0;
    const wordsRemaining = totalWords - currentIndex;
    const estimatedTime = calculateReadingTime(wordsRemaining, wpm);

    return (
        <div className="w-full max-w-3xl mx-auto space-y-6">
            {/* Combined Progress/Control Slider */}
            <div className="space-y-3">
                <label className="text-xs font-medium text-slate-500 dark:text-slate-400 block">
                    Reading Progress
                </label>

                {/* Single slider with visual progress */}
                <div className="relative w-full h-3">
                    {/* Background track */}
                    <div className="absolute inset-0 bg-slate-200 dark:bg-slate-700 rounded-full" />

                    {/* Interactive slider */}
                    <input
                        type="range"
                        min={0}
                        max={Math.max(0, totalWords - 1)}
                        value={currentIndex}
                        onChange={(e) => onIndexChange(parseInt(e.target.value))}
                        disabled={totalWords === 0}
                        className="absolute inset-0 w-full h-full appearance-none bg-transparent cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed
                        [&::-webkit-slider-thumb]:appearance-none 
                        [&::-webkit-slider-thumb]:w-5 
                        [&::-webkit-slider-thumb]:h-5 
                        [&::-webkit-slider-thumb]:rounded-full 
                        [&::-webkit-slider-thumb]:bg-white
                        [&::-webkit-slider-thumb]:border-2
                        [&::-webkit-slider-thumb]:border-slate-800 dark:[&::-webkit-slider-thumb]:border-slate-400
                        [&::-webkit-slider-thumb]:shadow-lg
                        [&::-webkit-slider-thumb]:cursor-pointer
                        hover:[&::-webkit-slider-thumb]:scale-110
                        [&::-webkit-slider-thumb]:transition-transform
                        [&::-moz-range-thumb]:w-5
                        [&::-moz-range-thumb]:h-5
                        [&::-moz-range-thumb]:rounded-full
                        [&::-moz-range-thumb]:bg-white
                        [&::-moz-range-thumb]:border-2
                        [&::-moz-range-thumb]:border-slate-800 dark:[&::-moz-range-thumb]:border-slate-400
                        [&::-moz-range-thumb]:shadow-lg
                        [&::-moz-range-thumb]:cursor-pointer"
                    />
                </div>

                {/* Info row */}
                <div className="flex justify-between items-center text-sm text-slate-500 dark:text-slate-400">
                    <span className="font-medium">
                        {currentIndex + 1} / {totalWords} words ({Math.round(progress)}%)
                    </span>

                    <div className="flex items-center gap-3">
                        {/* Estimated time remaining */}
                        {wordsRemaining > 0 && (
                            <span className="text-xs">
                                ~{formatReadingTime(estimatedTime)} left
                            </span>
                        )}

                        {/* Timer countdown (if active) */}
                        {timeRemaining !== null && (
                            <span
                                className={`font-mono font-semibold transition-colors ${timeRemaining <= 10
                                    ? 'text-orange-500'
                                    : 'text-slate-800 dark:text-slate-50'
                                    }`}
                            >
                                {formatTime(timeRemaining)}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Control Buttons */}
            <div className="flex items-center justify-center gap-3">
                <button
                    onClick={onPlayPause}
                    disabled={totalWords === 0}
                    className="btn-icon-primary hover-scale"
                    title={isPlaying ? "Pause (Space)" : "Play (Space)"}
                    aria-label={isPlaying ? "Pause reading" : "Play reading"}
                >
                    {isPlaying ? (
                        <Pause className="w-7 h-7" />
                    ) : (
                        <Play className="w-7 h-7 ml-0.5" />
                    )}
                </button>

                <button
                    onClick={onReset}
                    disabled={currentIndex === 0 && !isPlaying}
                    className="btn-icon"
                    title="Reset (R)"
                    aria-label="Reset reading"
                >
                    <RotateCcw className="w-5 h-5" />
                </button>
            </div>

            {/* Keyboard Shortcuts Hint */}
            <div className="text-center text-xs text-slate-500 dark:text-slate-400 space-x-3">
                <span className="inline-flex items-center gap-1.5">
                    <kbd className="px-2 py-1 bg-slate-100 dark:bg-slate-700 dark:border dark:border-slate-600 rounded font-mono text-[10px]">Space</kbd>
                    <span>Play/Pause</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                    <kbd className="px-2 py-1 bg-slate-100 dark:bg-slate-700 dark:border dark:border-slate-600 rounded font-mono text-[10px]">←/→</kbd>
                    <span>Navigate</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                    <kbd className="px-2 py-1 bg-slate-100 dark:bg-slate-700 dark:border dark:border-slate-600 rounded font-mono text-[10px]">shift + ←/→</kbd>
                    <span>+- 10 Navigate</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                    <kbd className="px-2 py-1 bg-slate-100 dark:bg-slate-700 dark:border dark:border-slate-600 rounded font-mono text-[10px]">R</kbd>
                    <span>Reset</span>
                </span>
            </div>
        </div>
    );
}
