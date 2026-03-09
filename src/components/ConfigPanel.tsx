import { Clock, AlertTriangle } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface ConfigPanelProps {
    minDelay: number;
    setMinDelay: (val: number) => void;
    maxDelay: number;
    setMaxDelay: (val: number) => void;
}

export function ConfigPanel({ minDelay, setMinDelay, maxDelay, setMaxDelay }: ConfigPanelProps) {
    return (
        <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Configuración
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <div className="flex justify-between text-xs text-slate-400">
                        <span>Delay mínimo</span>
                        <span>{minDelay}s</span>
                    </div>
                    <Slider
                        value={[minDelay]}
                        onValueChange={(v) => setMinDelay(v[0])}
                        min={10}
                        max={60}
                        step={5}
                        className="w-full"
                    />
                </div>
                <div className="space-y-2">
                    <div className="flex justify-between text-xs text-slate-400">
                        <span>Delay máximo</span>
                        <span>{maxDelay}s</span>
                    </div>
                    <Slider
                        value={[maxDelay]}
                        onValueChange={(v) => setMaxDelay(v[0])}
                        min={20}
                        max={120}
                        step={5}
                        className="w-full"
                    />
                </div>
                <Alert className="bg-yellow-500/10 border-yellow-500/30">
                    <AlertTriangle className="w-4 h-4 text-yellow-400" />
                    <AlertDescription className="text-xs text-yellow-200">
                        Delays aleatorios entre {minDelay}s y {maxDelay}s para evitar bloqueos
                    </AlertDescription>
                </Alert>
            </CardContent>
        </Card>
    );
}
