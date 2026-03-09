import { Users, FileSpreadsheet, CheckCircle, RefreshCw } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '@/components/ui/table';

interface Contact {
    nombre: string;
    telefono: string;
}

interface ContactTableProps {
    contacts: Contact[];
    selectedContacts: Set<number>;
    selectAll: boolean;
    toggleSelectAll: () => void;
    toggleContact: (index: number) => void;
    isSending: boolean;
    currentIndex: number;
}

export function ContactTable({
    contacts,
    selectedContacts,
    selectAll,
    toggleSelectAll,
    toggleContact,
    isSending,
    currentIndex
}: ContactTableProps) {
    return (
        <Card className="bg-slate-800/50 border-slate-700/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium text-slate-300 flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        Contactos
                    </CardTitle>
                    {contacts.length > 0 && (
                        <div className="flex items-center gap-2">
                            <Label className="text-xs text-slate-400 flex items-center gap-2 cursor-pointer">
                                <Switch
                                    checked={selectAll}
                                    onCheckedChange={toggleSelectAll}
                                    className="data-[state=checked]:bg-green-500"
                                />
                                Seleccionar todos
                            </Label>
                            {selectedContacts.size > 0 && (
                                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                                    {selectedContacts.size} seleccionados
                                </Badge>
                            )}
                        </div>
                    )}
                </div>
            </CardHeader>
            <CardContent>
                {contacts.length === 0 ? (
                    <div className="text-center py-12 text-slate-500">
                        <FileSpreadsheet className="w-12 h-12 mx-auto mb-3 opacity-50" />
                        <p className="text-sm">No hay contactos cargados</p>
                        <p className="text-xs mt-1">Carga un archivo CSV, XLSX o PDF</p>
                    </div>
                ) : (
                    <ScrollArea className="h-[300px]">
                        <Table>
                            <TableHeader>
                                <TableRow className="border-slate-700 hover:bg-transparent">
                                    <TableHead className="w-12 text-slate-400"></TableHead>
                                    <TableHead className="text-slate-400">Nombre</TableHead>
                                    <TableHead className="text-slate-400">Teléfono</TableHead>
                                    <TableHead className="text-slate-400 w-20">Estado</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {contacts.map((contact, index) => (
                                    <TableRow
                                        key={index}
                                        className="border-slate-700/50 hover:bg-slate-700/30"
                                    >
                                        <TableCell>
                                            <input
                                                type="checkbox"
                                                checked={selectedContacts.has(index)}
                                                onChange={() => toggleContact(index)}
                                                className="w-4 h-4 rounded border-slate-600 bg-slate-700 text-green-500 focus:ring-green-500/20"
                                            />
                                        </TableCell>
                                        <TableCell className="font-medium text-slate-200">
                                            {contact.nombre}
                                        </TableCell>
                                        <TableCell className="text-slate-300 font-mono text-sm">
                                            {contact.telefono}
                                        </TableCell>
                                        <TableCell>
                                            {isSending && index < currentIndex ? (
                                                <CheckCircle className="w-4 h-4 text-green-400" />
                                            ) : isSending && index === currentIndex ? (
                                                <RefreshCw className="w-4 h-4 text-yellow-400 animate-spin" />
                                            ) : (
                                                <div className="w-2 h-2 rounded-full bg-slate-600" />
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </ScrollArea>
                )}
            </CardContent>
        </Card>
    );
}
