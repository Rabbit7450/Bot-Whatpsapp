#!/bin/bash

echo "🚀 Iniciando WhatsApp Bulk Sender"
echo "=================================="

# Verificar si Python está instalado
if ! command -v python3 &> /dev/null; then
    echo "❌ Python3 no está instalado. Por favor instálalo primero."
    exit 1
fi

# Verificar si Node está instalado
if ! command -v node &> /dev/null; then
    echo "❌ Node.js no está instalado. Por favor instálalo primero."
    exit 1
fi

# Instalar dependencias de Python si no están instaladas
echo "📦 Verificando dependencias de Python..."
pip install flask flask-cors pandas openpyxl PyPDF2 pdfplumber pywhatkit -q

# Iniciar backend en segundo plano
echo "🐍 Iniciando servidor backend..."
python3 backend.py &
BACKEND_PID=$!

# Esperar a que el backend inicie
sleep 2

# Iniciar frontend
echo "⚛️  Iniciando interfaz web..."
npm run dev &
FRONTEND_PID=$!

echo ""
echo "✅ Aplicación iniciada correctamente!"
echo ""
echo "🌐 Interfaz web: http://localhost:5173"
echo "🔌 API Backend: http://localhost:5000"
echo ""
echo "Presiona Ctrl+C para detener ambos servidores"
echo ""

# Función para detener servidores al salir
cleanup() {
    echo ""
    echo "🛑 Deteniendo servidores..."
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    echo "👋 Hasta luego!"
    exit 0
}

trap cleanup SIGINT SIGTERM

# Mantener script corriendo
wait
