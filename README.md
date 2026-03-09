# 📱 WhatsApp Bulk Sender

Aplicación de escritorio para envío masivo de mensajes de WhatsApp Web con soporte para archivos CSV, XLSX y PDF. Diseñada específicamente para números de Bolivia (+591).

![WhatsApp Bulk Sender](https://img.shields.io/badge/WhatsApp-Bulk%20Sender-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)
![Python](https://img.shields.io/badge/Python-3.8+-3776AB?style=for-the-badge&logo=python&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=white)

## ✨ Características

- 📁 **Soporte múltiple formatos**: CSV, XLSX, XLS y PDF
- 📝 **Personalización de mensajes**: Usa `{nombre}` para personalizar cada mensaje
- 🎨 **Interfaz moderna**: Diseño profesional con modo oscuro
- ⏱️ **Delays aleatorios**: Configurables para evitar bloqueos de WhatsApp
- 📊 **Visualización en tiempo real**: Tabla de contactos con progreso de envío
- 🖥️ **Consola de logs**: Monitorea el estado de cada envío
- ⏸️ **Control total**: Pausa, reanuda o detiene el envío en cualquier momento
- ✅ **Validación de números**: Formato automático para Bolivia (+591)

## 🚀 Instalación

### Requisitos previos

- Python 3.8 o superior
- Node.js 18 o superior
- Google Chrome instalado (para WhatsApp Web)

### Pasos de instalación

1. **Clonar o descargar el proyecto**
```bash
cd whatsapp-bulk-sender
```

2. **Instalar dependencias de Python**
```bash
pip install flask flask-cors pandas openpyxl PyPDF2 pdfplumber pywhatkit
```

3. **Instalar dependencias de Node.js**
```bash
npm install
```

4. **Iniciar la aplicación**

Opción A - Script automático:
```bash
bash start.sh
```

Opción B - Manual:
```bash
# Terminal 1: Backend
python backend.py

# Terminal 2: Frontend
npm run dev
```

5. **Abrir en el navegador**
```
http://localhost:5173
```

## 📖 Guía de uso

### 1. Cargar contactos

Arrastra o haz clic en la zona de carga para seleccionar tu archivo:

- **CSV**: Archivo con columnas "Nombre" y "Teléfono"
- **Excel (.xlsx/.xls)**: Misma estructura que CSV
- **PDF**: Documento con nombres y números de 8 dígitos

### 2. Escribir el mensaje

Escribe tu mensaje en el área de texto. Usa `{nombre}` para que se reemplace automáticamente:

```
Hola {nombre}, te escribo de parte de Mi Empresa...
```

### 3. Configurar delays

Ajusta el tiempo entre mensajes (recomendado: 20-40 segundos) para evitar que WhatsApp detecte spam.

### 4. Iniciar envío

Haz clic en "Iniciar Envío". Se abrirá WhatsApp Web y comenzará el proceso automáticamente.

**⚠️ Importante**: Debes tener sesión iniciada en WhatsApp Web.

## 📋 Formato de archivos

### CSV / Excel

Tu archivo debe tener columnas con estos nombres (no importa mayúsculas/minúsculas):

| Nombre | Teléfono |
|--------|----------|
| Juan Pérez | 71234567 |
| María García | 72345678 |
| Carlos López | 73456789 |

### PDF

El sistema buscará patrones de texto donde aparezca un nombre seguido de un número de 8 dígitos.

## ⚙️ Configuración avanzada

### Variables de entorno

Crea un archivo `.env` para personalizar:

```env
FLASK_PORT=5000
FLASK_DEBUG=False
COUNTRY_CODE=+591
```

### Personalización de delays

Los delays aleatorios entre mensajes ayudan a prevenir bloqueos:

- **Mínimo recomendado**: 15 segundos
- **Máximo recomendado**: 60 segundos
- **Para cuentas nuevas**: 30-60 segundos
- **Para cuentas establecidas**: 20-40 segundos

## ⚠️ Consideraciones importantes

### Prevención de bloqueos

1. **No envíes demasiados mensajes seguidos**: WhatsApp detecta patrones de spam
2. **Usa delays aleatorios**: Varía el tiempo entre mensajes
3. **Mensajes personalizados**: Evita mensajes idénticos masivos
4. **Cuenta verificada**: Usa una cuenta de WhatsApp Business si es posible
5. **Horario adecuado**: Envía en horarios razonables (9:00 - 20:00)

### Límites recomendados

- **Cuenta nueva**: Máximo 50 mensajes/día
- **Cuenta normal**: Máximo 100 mensajes/día
- **Cuenta Business**: Máximo 300 mensajes/día

### Formatos de teléfono

Los números deben tener 8 dígitos (Bolivia). El sistema agrega automáticamente el +591:

- ✅ `71234567` → `+59171234567`
- ✅ `7123-4567` → `+59171234567`
- ❌ `59171234567` (no incluir código de país)

## 🔧 Solución de problemas

### "Error al conectar con el servidor"

- Verifica que el backend esté corriendo: `python backend.py`
- Verifica que el puerto 5000 esté libre

### "WhatsApp Web no se abre"

- Asegúrate de tener Google Chrome instalado
- Verifica que pywhatkit esté instalado: `pip install pywhatkit`

### "Los mensajes no se envían"

- Debes tener sesión iniciada en WhatsApp Web
- Mantén el navegador visible durante el envío
- No uses el mouse/teclado durante el envío automático

### "No se detectan contactos del PDF"

- Asegúrate de que el PDF tenga texto seleccionable (no imágenes)
- El formato debe ser: nombre seguido de número de 8 dígitos

## 🛠️ Tecnologías utilizadas

### Backend
- **Flask**: Framework web Python
- **Pandas**: Procesamiento de CSV/Excel
- **PyPDF2 / pdfplumber**: Extracción de PDF
- **pywhatkit**: Automatización de WhatsApp Web

### Frontend
- **React 18**: Biblioteca UI
- **TypeScript**: Tipado estático
- **Tailwind CSS**: Estilos
- **shadcn/ui**: Componentes UI
- **Vite**: Build tool

## 📄 Licencia

Este proyecto es de uso libre. Úsalo responsablemente.

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

---

**Nota**: Esta herramienta es para fines educativos y de automatización legítima. No uses para spam o actividades no deseadas. El uso indebido puede resultar en bloqueo de tu cuenta de WhatsApp.
