import { AppConfig } from '@/config/app.config';
import { Gauge, Timer, Plus, Minus } from 'lucide-react';

interface QuickActionsProps {
    wpm: number;
    timerMinutes: number | null;
    onWPMChange: (wpm: number) => void;
    onTimerChange: (minutes: number | null) => void;
}

export default function QuickActions({
    wpm,
    timerMinutes,
    onWPMChange,
    onTimerChange,
}: QuickActionsProps) {
    const handleStepWPM = (delta: number) => {
        const newWPM = Math.min(Math.max(wpm + delta, AppConfig.reader.wpm.min), AppConfig.reader.wpm.max);
        onWPMChange(newWPM);
    };

    return (
        <div className="card-elevated p-5 space-y-6">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100 flex items-center gap-2">
                <Gauge className="w-4 h-4 text-blue-500" />
                Reading Controls
            </h3>

            {/* Speed Control Row */}
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-slate-500 dark:text-slate-400">Speed (WPM)</label>
                    <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded">
                        {wpm}
                    </span>
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={() => handleStepWPM(-10)}
                        className="btn-icon w-8 h-8 rounded-full"
                    >
                        <Minus className="w-4 h-4" />
                    </button>

                    <div className="flex-1 relative h-6 flex items-center">
                        <input
                            type="range"
                            min={AppConfig.reader.wpm.min}
                            max={AppConfig.reader.wpm.max}
                            step={10}
                            value={wpm}
                            onChange={(e) => onWPMChange(parseInt(e.target.value))}
                            className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-full appearance-none cursor-pointer 
                                [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 
                                [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-500 
                                [&::-webkit-slider-thumb]:shadow-md hover:[&::-webkit-slider-thumb]:scale-110
                                [&::-webkit-slider-thumb]:transition-transform"
                        />
                    </div>

                    <button
                        onClick={() => handleStepWPM(10)}
                        className="btn-icon w-8 h-8 rounded-full"
                    >
                        <Plus className="w-4 h-4" />
                    </button>
                </div>

                <div className="flex justify-between gap-1">
                    {AppConfig.reader.wpm.presets.map((preset) => (
                        <button
                            key={preset.value}
                            onClick={() => onWPMChange(preset.value)}
                            className={`flex-1 py-1.5 text-[10px] font-medium rounded-md transition-colors ${wpm === preset.value
                                    ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 ring-1 ring-blue-500/20'
                                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100 dark:bg-slate-800/50 dark:text-slate-400 dark:hover:bg-slate-800'
                                }`}
                        >
                            {preset.value}
                        </button>
                    ))}
                </div>
            </div>

            <div className="h-px bg-slate-100 dark:bg-slate-800" />

            {/* Timer Control Row */}
            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <label className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                        <Timer className="w-3.5 h-3.5" />
                        Timer (min)
                    </label>
                    {timerMinutes && (
                        <button
                            onClick={() => onTimerChange(null)}
                            className="text-[10px] text-red-500 hover:text-red-600 font-medium hover:underline"
                        >
                            Clear
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-4 gap-2">
                    {AppConfig.reader.timer.presets.map((min) => (
                        <button
                            key={min}
                            onClick={() => onTimerChange(min)}
                            className={`py-2 text-xs font-medium rounded-lg transition-all ${timerMinutes === min
                                    ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20'
                                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 dark:bg-slate-800/50 dark:text-slate-400 dark:hover:bg-slate-800 border border-transparent hover:border-slate-200 dark:hover:border-slate-700'
                                }`}
                        >
                            {min}m
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
