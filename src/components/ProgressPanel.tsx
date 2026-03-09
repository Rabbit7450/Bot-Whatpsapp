import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface ProgressPanelProps {
    currentIndex: number;
    total: number;
    progress: number;
    isPaused: boolean;
}

export function ProgressPanel({ currentIndex, total, progress, isPaused }: ProgressPanelProps) {
    return (
        <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-slate-300">
                        Progreso
                    </CardTitle>
                    <span className="text-sm text-slate-400">
                        {currentIndex} / {total}
                    </span>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
                <Progress value={progress} className="h-2" />
                <div className="flex justify-between text-xs text-slate-500">
                    <span>{Math.round(progress)}% completado</span>
                    {isPaused && <span className="text-yellow-400">Pausado</span>}
                </div>
            </CardContent>
        </Card>
    );
}
