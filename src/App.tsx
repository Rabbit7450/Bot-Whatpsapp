import { useState, useEffect, useCallback, useRef } from 'react';
import { toast } from 'sonner';

// Componentes propios
import { Header } from './components/Header';
import { UploadPanel } from './components/UploadPanel';
import { MessagePanel } from './components/MessagePanel';
import { ConfigPanel } from './components/ConfigPanel';
import { ControlButtons } from './components/ControlButtons';
import { ContactTable } from './components/ContactTable';
import { ProgressPanel } from './components/ProgressPanel';
import { LogConsole } from './components/LogConsole';

// Estilos
import './App.css';

interface Contact {
  nombre: string;
  telefono: string;
}

interface LogEntry {
  time: string;
  message: string;
  type: 'info' | 'success' | 'error' | 'warning';
}

interface Status {
  is_sending: boolean;
  current_index: number;
  total: number;
  logs: LogEntry[];
  paused: boolean;
  stopped: boolean;
}

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

function App() {
  // Estados
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [message, setMessage] = useState('Hola {nombre}, este es un mensaje automático.');
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [status, setStatus] = useState<Status>({
    is_sending: false,
    current_index: 0,
    total: 0,
    logs: [],
    paused: false,
    stopped: false
  });
  const [minDelay, setMinDelay] = useState(20);
  const [maxDelay, setMaxDelay] = useState(40);
  const [showLogs, setShowLogs] = useState(true);
  const [selectedContacts, setSelectedContacts] = useState<Set<number>>(new Set());
  const [selectAll, setSelectAll] = useState(false);

  const statusIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Polling de estado
  useEffect(() => {
    if (status.is_sending) {
      statusIntervalRef.current = setInterval(fetchStatus, 1500);
    } else {
      if (statusIntervalRef.current) clearInterval(statusIntervalRef.current);
    }
    return () => {
      if (statusIntervalRef.current) clearInterval(statusIntervalRef.current);
    };
  }, [status.is_sending]);

  const fetchStatus = async () => {
    try {
      const response = await fetch(`${API_URL}/status`);
      const data = await response.json();
      setStatus(data);
    } catch (error) {
      console.error('Error fetching status:', error);
    }
  };

  // Handlers de archivos
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length > 0) handleFileUpload(e.dataTransfer.files[0]);
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) handleFileUpload(e.target.files[0]);
  };

  const handleFileUpload = async (file: File) => {
    const validExtensions = ['.csv', '.xlsx', '.xls', '.pdf'];
    const ext = file.name.substring(file.name.lastIndexOf('.')).toLowerCase();

    if (!validExtensions.includes(ext)) {
      toast.error('Formato no soportado. Use CSV, XLSX o PDF');
      return;
    }

    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await fetch(`${API_URL}/upload`, { method: 'POST', body: formData });
      const data = await response.json();
      if (data.success) {
        setContacts(data.data);
        toast.success(`Se cargaron ${data.count} contactos`);
      } else {
        toast.error(data.error || 'Error al procesar archivo');
      }
    } catch (error) {
      toast.error('Error de conexión con el servidor');
    } finally {
      setIsUploading(false);
    }
  };

  // Handlers de envío
  const handleSend = async () => {
    if (contacts.length === 0) return toast.error('No hay contactos cargados');
    if (!message.trim()) return toast.error('El mensaje no puede estar vacío');

    const contactsToSend = selectedContacts.size > 0
      ? contacts.filter((_: Contact, i: number) => selectedContacts.has(i))
      : contacts;

    try {
      const resp = await fetch(`${API_URL}/send`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message, min_delay: minDelay, max_delay: maxDelay, contacts: contactsToSend }),
      });
      const data = await resp.json();
      if (data.success) {
        toast.success('Envío iniciado');
        fetchStatus();
      } else {
        toast.error(data.error || 'Error al iniciar');
      }
    } catch (error) {
      toast.error('Error de conexión');
    }
  };

  const handlePause = () => fetch(`${API_URL}/pause`, { method: 'POST' }).catch(() => toast.error('Error al pausar'));
  const handleResume = () => fetch(`${API_URL}/resume`, { method: 'POST' }).catch(() => toast.error('Error al reanudar'));
  const handleStop = () => fetch(`${API_URL}/stop`, { method: 'POST' }).catch(() => toast.error('Error al detener'));

  const handleClear = async () => {
    setContacts([]);
    setSelectedContacts(new Set());
    setSelectAll(false);
    fetch(`${API_URL}/clear`, { method: 'POST' }).catch(console.error);
  };

  const toggleSelectAll = () => {
    if (selectAll) setSelectedContacts(new Set());
    else setSelectedContacts(new Set(contacts.map((_: Contact, i: number) => i)));
    setSelectAll(!selectAll);
  };

  const toggleContact = (index: number) => {
    const newSelected = new Set(selectedContacts);
    if (newSelected.has(index)) newSelected.delete(index);
    else newSelected.add(index);
    setSelectedContacts(newSelected);
    setSelectAll(newSelected.size === contacts.length);
  };

  const currentProgress = status.total > 0 ? (status.current_index / status.total) * 100 : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          <div className="lg:col-span-1 space-y-6">
            <UploadPanel
              isDragging={isDragging} isUploading={isUploading} contactCount={contacts.length}
              handleDragOver={handleDragOver} handleDragLeave={handleDragLeave} handleDrop={handleDrop}
              handleFileInput={handleFileInput} handleClear={handleClear}
            />
            <MessagePanel message={message} setMessage={setMessage} />
            <ConfigPanel minDelay={minDelay} setMinDelay={setMinDelay} maxDelay={maxDelay} setMaxDelay={setMaxDelay} />
            <ControlButtons
              isSending={status.is_sending} isPaused={status.paused} contactCount={contacts.length}
              messageEmpty={!message.trim()} handleSend={handleSend} handlePause={handlePause}
              handleResume={handleResume} handleStop={handleStop}
            />
          </div>

          <div className="lg:col-span-2 space-y-6">
            <ContactTable
              contacts={contacts} selectedContacts={selectedContacts} selectAll={selectAll}
              toggleSelectAll={toggleSelectAll} toggleContact={toggleContact}
              isSending={status.is_sending} currentIndex={status.current_index}
            />
            {status.is_sending && (
              <ProgressPanel currentIndex={status.current_index} total={status.total} progress={currentProgress} isPaused={status.paused} />
            )}
            <LogConsole logs={status.logs} showLogs={showLogs} setShowLogs={setShowLogs} />
          </div>

        </div>
      </main>
    </div>
  );
}

export default App;

