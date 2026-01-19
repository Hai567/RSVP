import { useState } from 'react';
import { countWords, sanitizeText } from '@/lib/textProcessor';
import { AppConfig } from '@/config/app.config';
import { FileText, Trash2, Upload } from 'lucide-react';

interface TextInputProps {
    onTextLoad: (text: string) => void;
    disabled?: boolean;
}

export default function TextInput({ onTextLoad, disabled = false }: TextInputProps) {
    const [text, setText] = useState('');
    const wordCount = countWords(text);

    const handleLoadText = () => {
        if (text.trim()) {
            onTextLoad(sanitizeText(text));
        }
    };

    const handleLoadSample = (sampleKey: keyof typeof AppConfig.samples) => {
        const sampleText = AppConfig.samples[sampleKey];
        setText(sampleText);
        onTextLoad(sampleText);
    };

    const handleClear = () => {
        setText('');
    };

    return (
        <div className="card p-6 space-y-4">
            <div className="space-y-2">
                <label
                    htmlFor="text-input"
                    className="flex items-center gap-2 text-sm font-medium text-muted-foreground"
                >
                    <FileText className="w-4 h-4" />
                    Paste your text here
                </label>
                <textarea
                    id="text-input"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Paste or type text to read using RSVP technique..."
                    disabled={disabled}
                    className="textarea min-h-[200px]"
                    rows={8}
                />
            </div>

            {/* Word count and reading estimate */}
            <div className="flex items-center justify-between gap-4 text-sm">
                <div className="text-muted-foreground">
                    {wordCount > 0 ? (
                        <span className="font-medium">
                            {wordCount} {wordCount === 1 ? 'word' : 'words'}
                            {wordCount > 0 && (
                                <span className="ml-2 opacity-75">
                                    (~{Math.ceil(wordCount / 300)} min at 300 WPM)
                                </span>
                            )}
                        </span>
                    ) : (
                        <span className="opacity-75">No text yet</span>
                    )}
                </div>
            </div>

            {/* Sample loaders */}
            <div className="border-t pt-4">
                <div className="flex items-center gap-2 mb-3">
                    <span className="text-xs font-medium text-muted-foreground">
                        Quick samples:
                    </span>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <button
                        onClick={() => handleLoadSample('short')}
                        className="btn-ghost text-xs"
                        disabled={disabled}
                    >
                        Short
                    </button>
                    <button
                        onClick={() => handleLoadSample('medium')}
                        className="btn-ghost text-xs"
                        disabled={disabled}
                    >
                        Medium
                    </button>
                    <button
                        onClick={() => handleLoadSample('long')}
                        className="btn-ghost text-xs"
                        disabled={disabled}
                    >
                        Long
                    </button>
                </div>
            </div>

            {/* Action buttons */}
            <div className="flex items-center justify-end gap-2 pt-2">
                <button
                    onClick={handleClear}
                    disabled={!text || disabled}
                    className="btn-secondary text-sm flex items-center gap-2"
                >
                    <Trash2 className="w-4 h-4" />
                    Clear
                </button>

                <button
                    onClick={handleLoadText}
                    disabled={!text.trim() || disabled}
                    className="btn-primary text-sm flex items-center gap-2"
                >
                    <Upload className="w-4 h-4" />
                    Load Text
                </button>
            </div>
        </div>
    );
}
