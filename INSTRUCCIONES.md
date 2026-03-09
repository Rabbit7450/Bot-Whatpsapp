# 🚀 Instrucciones de Ejecución - WhatsApp Bulk Sender

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

1. **Python 3.8+**
   - Windows: Descarga desde [python.org](https://python.org)
   - Mac: `brew install python3`
   - Linux: `sudo apt install python3`

2. **Node.js 18+**
   - Descarga desde [nodejs.org](https://nodejs.org)

3. **Google Chrome**
   - Necesario para WhatsApp Web
   - Descarga desde [google.com/chrome](https://google.com/chrome)

## 📦 Instalación Rápida

### Paso 1: Navegar al directorio

```bash
cd /mnt/okcomputer/output/app
```

### Paso 2: Instalar dependencias de Python

```bash
pip install flask flask-cors pandas openpyxl PyPDF2 pdfplumber pywhatkit
```

### Paso 3: Instalar dependencias de Node.js

```bash
npm install
```

## ▶️ Ejecución

### Opción 1: Script Automático (Recomendado)

```bash
bash start.sh
```

Este script iniciará automáticamente:
- Backend en http://localhost:5000
- Frontend en http://localhost:5173

### Opción 2: Manual (Dos terminales)

**Terminal 1 - Backend:**
```bash
python backend.py
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

## 🌐 Acceso

Una vez iniciados los servidores:

- **Interfaz Web**: http://localhost:5173
- **API Backend**: http://localhost:5000

## 📱 Primera vez usando WhatsApp Web

1. Abre http://localhost:5173
2. Carga tu archivo de contactos
3. Escribe tu mensaje con `{nombre}`
4. Haz clic en "Iniciar Envío"
5. **IMPORTANTE**: Se abrirá WhatsApp Web en Chrome
6. Escanea el código QR con tu teléfono
7. La próxima vez no necesitarás escanear de nuevo

## 📝 Formato de Archivos

### CSV o Excel (.xlsx)

Crea un archivo con estas columnas:

| Nombre | Telefono |
|--------|----------|
| Juan Perez | 71234567 |
| Maria Garcia | 72345678 |

### PDF

El sistema buscará automáticamente nombres seguidos de números de 8 dígitos.

## ⚙️ Configuración Recomendada

### Delays (Tiempos de espera)

- **Cuenta nueva**: 30-60 segundos entre mensajes
- **Cuenta normal**: 20-40 segundos entre mensajes
- **Máximo diario**: No más de 100 mensajes por día

### Mensajes

- Siempre usa `{nombre}` para personalizar
- Varía el contenido de los mensajes
- Evita enlaces sospechosos
- No uses MAYÚSCULAS excesivas

## 🛠️ Solución de Problemas

### Error "No module named 'flask'"

```bash
pip install flask flask-cors
```

### Error "Cannot find module"

```bash
npm install
```

### WhatsApp Web no abre

1. Verifica que Chrome esté instalado
2. En Windows, asegúrate de que Chrome esté en el PATH
3. Intenta abrir Chrome manualmente primero

### Los mensajes no se envían

1. Debes tener sesión iniciada en WhatsApp Web
2. No minimices el navegador durante el envío
3. No uses el mouse/teclado mientras se envían mensajes
4. Mantén el navegador visible

### Puerto 5000 ocupado

```bash
# Mac/Linux
lsof -ti:5000 | xargs kill -9

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Puerto 5173 ocupado

```bash
# Busca y mata el proceso, o simplemente reinicia la computadora
```

## 🔒 Seguridad

- Nunca compartas tu sesión de WhatsApp Web
- Cierra siempre la sesión cuando termines
- No uses esta herramienta para spam
- Respeta la privacidad de los contactos

## 📞 Soporte

Si encuentras problemas:

1. Revisa que todos los requisitos estén instalados
2. Verifica los logs en la consola
3. Revisa que los puertos 5000 y 5173 estén libres
4. Asegúrate de tener conexión a internet

## 🎨 Interfaz Web

La interfaz incluye:

- **Zona de carga**: Arrastra archivos CSV, XLSX o PDF
- **Tabla de contactos**: Visualiza y selecciona contactos
- **Editor de mensajes**: Escribe con `{nombre}` para personalizar
- **Configuración de delays**: Ajusta tiempos entre mensajes
- **Consola de logs**: Monitorea el progreso en tiempo real
- **Controles**: Inicia, pausa, reanuda o detiene el envío

## ⚠️ Advertencias

- **NO** envíes mensajes a desconocidos sin consentimiento
- **NO** uses esta herramienta para spam o phishing
- **NO** excedas los límites diarios de WhatsApp
- WhatsApp puede bloquear tu cuenta por uso indebido
- Usa esta herramienta bajo tu propia responsabilidad

## 🎉 ¡Listo!

Sigue estas instrucciones y estarás enviando mensajes masivos de WhatsApp en minutos.

Recuerda: **Con gran poder viene gran responsabilidad** 🕷️
