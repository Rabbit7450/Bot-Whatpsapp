import { useRef, useEffect } from 'react';
import { FileText, ChevronUp, ChevronDown, CheckCircle, XCircle, AlertTriangle, Clock } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface LogEntry {
    time: string;
    message: string;
    type: 'info' | 'success' | 'error' | 'warning';
}

interface LogConsoleProps {
    logs: LogEntry[];
    showLogs: boolean;
    setShowLogs: (show: boolean) => void;
}

export function LogConsole({ logs, showLogs, setShowLogs }: LogConsoleProps) {
    const logsEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (logsEndRef.current && showLogs) {
            logsEndRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [logs, showLogs]);

    const getLogColor = (type: string) => {
        switch (type) {
            case 'success': return 'text-green-400';
            case 'error': return 'text-red-400';
            case 'warning': return 'text-yellow-400';
            default: return 'text-blue-300';
        }
    };

    const getLogIcon = (type: string) => {
        switch (type) {
            case 'success': return <CheckCircle className="w-3 h-3 text-green-400" />;
            case 'error': return <XCircle className="w-3 h-3 text-red-400" />;
            case 'warning': return <AlertTriangle className="w-3 h-3 text-yellow-400" />;
            default: return <Clock className="w-3 h-3 text-blue-300" />;
        }
    };

    return (
        <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                        <FileText className="w-4 h-4" />
                        Consola
                    </CardTitle>
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowLogs(!showLogs)}
                        className="text-slate-400 hover:text-slate-300"
                    >
                        {showLogs ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </Button>
                </div>
            </CardHeader>
            {showLogs && (
                <CardContent>
                    <ScrollArea className="h-[200px] bg-slate-950 rounded-lg p-3 font-mono text-xs">
                        {logs.length === 0 ? (
                            <p className="text-slate-600 italic">Esperando para iniciar...</p>
                        ) : (
                            <div className="space-y-1">
                                {logs.map((log, index) => (
                                    <div key={index} className="flex items-start gap-2">
                                        <span className="text-slate-600 shrink-0">[{log.time}]</span>
                                        <span className="shrink-0 mt-0.5">{getLogIcon(log.type)}</span>
                                        <span className={getLogColor(log.type)}>{log.message}</span>
                                    </div>
                                ))}
                                <div ref={logsEndRef} />
                            </div>
                        )}
                    </ScrollArea>
                </CardContent>
            )}
        </Card>
    );
}
