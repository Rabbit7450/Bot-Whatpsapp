import os
import re
import json
import time
import random
import threading
from datetime import datetime
from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import PyPDF2
import pdfplumber

app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = './uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

class WhatsAppSender:
    def __init__(self):
        self.uploaded_data = []
        self.status = {
            "is_sending": False,
            "current_index": 0,
            "total": 0,
            "logs": [],
            "paused": False,
            "stopped": False
        }
        self.lock = threading.Lock()
        self._worker_thread = None

    def log(self, message, type_="info"):
        """Agrega un mensaje al log con timestamp de forma segura"""
        timestamp = datetime.now().strftime("%H:%M:%S")
        log_entry = {"time": timestamp, "message": message, "type": type_}
        with self.lock:
            self.status["logs"].append(log_entry)
        print(f"[{timestamp}] [{type_}] {message}")

    def update_status(self, **kwargs):
        """Actualiza el estado de forma segura"""
        with self.lock:
            self.status.update(kwargs)

    def get_status(self):
        """Retorna una copia del estado actual"""
        with self.lock:
            return self.status.copy()

    def validate_phone(self, phone):
        """Valida y formatea número de teléfono boliviano"""
        phone = str(phone).strip().replace(" ", "").replace("-", "").replace(".", "")
        if phone.startswith("+591"):
            phone = phone[4:]
        elif phone.startswith("591"):
            phone = phone[3:]
        
        if len(phone) == 8 and phone.isdigit():
            return f"+591{phone}"
        return None

    def process_dataframe(self, df):
        """Procesa DataFrame buscando columnas de nombre y teléfono"""
        nombre_cols = [col for col in df.columns if any(keyword in col.lower() 
                       for keyword in ['nombre', 'name', 'contacto', 'cliente', 'persona'])]
        telefono_cols = [col for col in df.columns if any(keyword in col.lower() 
                         for keyword in ['telefono', 'tel', 'phone', 'celular', 'movil', 'contacto'])]
        
        if not nombre_cols:
            nombre_cols = [df.columns[0]]
        
        if not telefono_cols:
            for col in df.columns:
                if df[col].dtype in ['int64', 'float64'] or df[col].astype(str).str.match(r'^\d{7,10}$').any():
                    telefono_cols = [col]
                    break
            if not telefono_cols:
                raise ValueError("No se encontró columna de teléfono válida")
        
        results = []
        for _, row in df.iterrows():
            nombre = str(row[nombre_cols[0]]) if pd.notna(row[nombre_cols[0]]) else ""
            telefono = str(row[telefono_cols[0]]) if pd.notna(row[telefono_cols[0]]) else ""
            telefono_formateado = self.validate_phone(telefono)
            
            if nombre and telefono_formateado:
                results.append({
                    "nombre": nombre.strip(),
                    "telefono": telefono_formateado,
                    "original_phone": telefono
                })
        return results

    def extract_data(self, file_path, ext):
        """Extrae datos según la extensión del archivo"""
        try:
            if ext == '.csv':
                df = pd.read_csv(file_path)
            elif ext in ['.xlsx', '.xls']:
                df = pd.read_excel(file_path)
            elif ext == '.pdf':
                return self.extract_from_pdf(file_path)
            else:
                raise ValueError(f"Extensión {ext} no soportada")
            
            return self.process_dataframe(df)
        except Exception as e:
            self.log(f"Error extrayendo datos: {str(e)}", "error")
            raise

    def extract_from_pdf(self, file_path):
        """Extrae datos de PDF usando regex"""
        results = []
        # Intentar con pdfplumber
        try:
            with pdfplumber.open(file_path) as pdf:
                for page in pdf.pages:
                    text = page.extract_text()
                    if text:
                        results.extend(self._parse_text_lines(text))
        except Exception as e:
            self.log(f"Error con pdfplumber: {e}", "warning")

        # Intentar con PyPDF2 si no hay resultados
        if not results:
            try:
                with open(file_path, 'rb') as file:
                    reader = PyPDF2.PdfReader(file)
                    for page in reader.pages:
                        text = page.extract_text()
                        if text:
                            results.extend(self._parse_text_lines(text))
            except Exception as e:
                self.log(f"Error con PyPDF2: {e}", "error")
        
        return results

    def _parse_text_lines(self, text):
        results = []
        lines = text.split('\n')
        for line in lines:
            phone_match = re.search(r'\b(\d{8})\b', line)
            if phone_match:
                phone = phone_match.group(1)
                name_part = line[:phone_match.start()].strip()
                name_part = re.sub(r'^[^a-zA-ZáéíóúÁÉÍÓÚñÑ]*', '', name_part)
                name_part = re.sub(r'[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]', '', name_part).strip()
                
                if name_part and len(name_part) > 2:
                    tel = self.validate_phone(phone)
                    if tel:
                        results.append({"nombre": name_part, "telefono": tel, "original_phone": phone})
        return results

    def send_whatsapp_message(self, phone, message, wait_time=15):
        """Envía mensaje usando pywhatkit"""
        import pywhatkit as kit
        kit.sendwhatmsg_instantly(phone, message, wait_time=wait_time, tab_close=True)

    def sending_worker(self, contacts, message_template, min_delay, max_delay):
        """Hebra que realiza el envío masivo"""
        try:
            self.update_status(is_sending=True, total=len(contacts), current_index=0, logs=[], stopped=False, paused=False)
            self.log(f"Iniciando envío a {len(contacts)} contactos")

            for i, contact in enumerate(contacts):
                # Control de parada y pausa
                while True:
                    cur_status = self.get_status()
                    if cur_status["stopped"]:
                        self.log("Envío detenido por el usuario", "warning")
                        return
                    if not cur_status["paused"]:
                        break
                    time.sleep(0.5)

                self.update_status(current_index=i + 1)
                nombre = contact["nombre"]
                telefono = contact["telefono"]
                
                # Reemplazo de variables
                mensaje = message_template.replace("{nombre}", nombre).replace("{Nombre}", nombre).replace("{NOMBRE}", nombre)

                try:
                    self.log(f"Enviando a {nombre} ({telefono})...")
                    self.send_whatsapp_message(telefono, mensaje)
                    self.log(f"✓ Mensaje enviado a {nombre}", "success")
                    
                    if i < len(contacts) - 1:
                        delay = random.randint(min_delay, max_delay)
                        self.log(f"Esperando {delay} segundos...")
                        time.sleep(delay)
                except Exception as e:
                    self.log(f"✗ Error al enviar a {nombre}: {str(e)}", "error")

            self.log("Proceso de envío completado", "success")
        except Exception as e:
            self.log(f"Error crítico en el worker: {str(e)}", "error")
        finally:
            self.update_status(is_sending=False)

    def start_process(self, contacts, message, min_delay, max_delay):
        if self.get_status()["is_sending"]:
            return False, "Ya hay un envío en progreso"
        
        self._worker_thread = threading.Thread(
            target=self.sending_worker,
            args=(contacts, message, min_delay, max_delay),
            daemon=True
        )
        self._worker_thread.start()
        return True, "Envío iniciado"

sender = WhatsAppSender()

@app.route('/api/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return jsonify({"error": "No se envió ningún archivo"}), 400
    
    file = request.files['file']
    if not file.filename:
        return jsonify({"error": "Nombre de archivo vacío"}), 400
    
    try:
        file_path = os.path.join(UPLOAD_FOLDER, file.filename)
        file.save(file_path)
        ext = os.path.splitext(file.filename)[1].lower()
        
        sender.uploaded_data = sender.extract_data(file_path, ext)
        os.remove(file_path)
        
        return jsonify({
            "success": True,
            "count": len(sender.uploaded_data),
            "data": sender.uploaded_data
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/contacts', methods=['GET'])
def get_contacts():
    return jsonify({
        "count": len(sender.uploaded_data),
        "data": sender.uploaded_data
    })

@app.route('/api/send', methods=['POST'])
def start_sending():
    data = request.json
    success, msg = sender.start_process(
        data.get('contacts', sender.uploaded_data),
        data.get('message', ''),
        data.get('min_delay', 20),
        data.get('max_delay', 40)
    )
    if not success:
        return jsonify({"error": msg}), 400
    return jsonify({"success": True, "message": msg})

@app.route('/api/status', methods=['GET'])
def get_status():
    return jsonify(sender.get_status())

@app.route('/api/pause', methods=['POST'])
def pause_sending():
    sender.update_status(paused=True)
    sender.log("Envío pausado", "warning")
    return jsonify({"success": True})

@app.route('/api/resume', methods=['POST'])
def resume_sending():
    sender.update_status(paused=False)
    sender.log("Envío reanudado", "success")
    return jsonify({"success": True})

@app.route('/api/stop', methods=['POST'])
def stop_sending():
    sender.update_status(stopped=True)
    sender.log("Deteniendo envío...", "warning")
    return jsonify({"success": True})

@app.route('/api/clear', methods=['POST'])
def clear_all():
    sender.uploaded_data = []
    sender.update_status(logs=[])
    return jsonify({"success": True})

if __name__ == '__main__':
    app.run(debug=True, port=5000, threaded=True)

