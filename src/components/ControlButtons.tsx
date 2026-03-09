import { Play, Pause, Square } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface ControlButtonsProps {
    isSending: boolean;
    isPaused: boolean;
    contactCount: number;
    messageEmpty: boolean;
    handleSend: () => void;
    handlePause: () => void;
    handleResume: () => void;
    handleStop: () => void;
}

export function ControlButtons({
    isSending,
    isPaused,
    contactCount,
    messageEmpty,
    handleSend,
    handlePause,
    handleResume,
    handleStop
}: ControlButtonsProps) {
    return (
        <div className="flex gap-2">
            {!isSending ? (
                <Button
                    onClick={handleSend}
                    disabled={contactCount === 0 || messageEmpty}
                    className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
                >
                    <Play className="w-4 h-4 mr-2" />
                    Iniciar Envío
                </Button>
            ) : isPaused ? (
                <Button
                    onClick={handleResume}
                    className="flex-1 bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white"
                >
                    <Play className="w-4 h-4 mr-2" />
                    Reanudar
                </Button>
            ) : (
                <Button
                    onClick={handlePause}
                    variant="outline"
                    className="flex-1 border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10"
                >
                    <Pause className="w-4 h-4 mr-2" />
                    Pausar
                </Button>
            )}

            {isSending && (
                <Button
                    onClick={handleStop}
                    variant="outline"
                    className="border-red-500/50 text-red-400 hover:bg-red-500/10"
                >
                    <Square className="w-4 h-4" />
                </Button>
            )}
        </div>
    );
}
