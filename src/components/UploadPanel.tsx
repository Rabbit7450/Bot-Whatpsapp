import { useRef } from 'react';
import { Upload, RefreshCw, Users, Trash2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface UploadPanelProps {
    isDragging: boolean;
    isUploading: boolean;
    contactCount: number;
    handleDragOver: (e: React.DragEvent) => void;
    handleDragLeave: (e: React.DragEvent) => void;
    handleDrop: (e: React.DragEvent) => void;
    handleFileInput: (e: React.ChangeEvent<HTMLInputElement>) => void;
    handleClear: () => void;
}

export function UploadPanel({
    isDragging,
    isUploading,
    contactCount,
    handleDragOver,
    handleDragLeave,
    handleDrop,
    handleFileInput,
    handleClear
}: UploadPanelProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);

    return (
        <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <Upload className="w-4 h-4" />
                    Cargar Contactos
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`
            relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer
            transition-all duration-200
            ${isDragging
                            ? 'border-green-500 bg-green-500/10'
                            : 'border-slate-600 hover:border-slate-500 hover:bg-slate-700/30'
                        }
            ${isUploading && 'pointer-events-none opacity-50'}
          `}
                >
                    <input
                        ref={fileInputRef}
                        type="file"
                        accept=".csv,.xlsx,.xls,.pdf"
                        onChange={handleFileInput}
                        className="hidden"
                    />
                    <div className="flex flex-col items-center gap-2">
                        <div className="w-12 h-12 bg-slate-700/50 rounded-full flex items-center justify-center">
                            {isUploading ? (
                                <RefreshCw className="w-6 h-6 text-green-400 animate-spin" />
                            ) : (
                                <Upload className="w-6 h-6 text-slate-400" />
                            )}
                        </div>
                        <div>
                            <p className="text-sm font-medium text-slate-300">
                                {isUploading ? 'Procesando...' : 'Arrastra o haz clic'}
                            </p>
                            <p className="text-xs text-slate-500 mt-1">
                                CSV, XLSX o PDF
                            </p>
                        </div>
                    </div>
                </div>

                {contactCount > 0 && (
                    <div className="mt-4 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <Users className="w-4 h-4 text-slate-400" />
                            <span className="text-sm text-slate-300">
                                {contactCount} contactos
                            </span>
                        </div>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleClear}
                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                        >
                            <Trash2 className="w-4 h-4" />
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
