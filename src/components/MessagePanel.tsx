import { MessageSquare } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';

interface MessagePanelProps {
    message: string;
    setMessage: (msg: string) => void;
}

export function MessagePanel({ message, setMessage }: MessagePanelProps) {
    return (
        <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    Mensaje
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <Textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Escribe tu mensaje... Usa {nombre} para personalizar"
                    className="min-h-[120px] bg-slate-900/50 border-slate-600 text-slate-200 placeholder:text-slate-500 resize-none"
                />
                <div className="flex items-center gap-2 text-xs text-slate-500">
                    <Badge variant="secondary" className="text-xs bg-slate-700 text-slate-300">
                        {'{nombre}'}
                    </Badge>
                    <span>se reemplazará con el nombre del contacto</span>
                </div>
            </CardContent>
        </Card>
    );
}
