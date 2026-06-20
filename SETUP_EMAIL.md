# 📧 Configuración de Email - Sistema La Cacha

## 🚀 Inicio Rápido (5 minutos)

### Paso 1: Configurar Gmail para App Passwords

1. **Abre Google Account**: https://myaccount.google.com

2. **Seguridad** (izquierda) → Desplázate hasta **"App passwords"**
   - Si no ves "App passwords", habilita 2FA primero:
     - Seguridad → Verificación en dos pasos → Activar

3. **Selecciona**:
   - App: `Mail`
   - Device: `Windows Computer` (o tu SO)

4. **Google te dará 16 caracteres**: `xxxx xxxx xxxx xxxx`
   - Copia sin espacios: `xxxxxxxxxxxxxxxx`

### Paso 2: Configurar archivo .env

1. Abre `.env` en la carpeta del proyecto

2. Reemplaza:
   ```env
   GMAIL_USER=tu-email@gmail.com
   GMAIL_PASSWORD=xxxx-xxxx-xxxx-xxxx
   ```

   **Ejemplo:**
   ```env
   GMAIL_USER=mauricio.ramirez@gmail.com
   GMAIL_PASSWORD=abcdefghijklmnop
   ```

3. **Importante**: 
   - ⚠️ NUNCA uses tu contraseña normal de Gmail
   - ✅ USA SOLO la contraseña de APP que generaste

### Paso 3: Instalar dependencias

1. **Abre Terminal** en la carpeta del proyecto

2. Ejecuta:
   ```bash
   npm install
   ```
   
   Esto instalará:
   - express
   - nodemailer
   - cors
   - dotenv

### Paso 4: Iniciar el servidor

En la misma terminal:

```bash
npm start
```

Deberías ver:
```
🚀 Servidor La Cacha corriendo en http://localhost:3000
📧 Sistema de correos configurado
```

---

## 📊 Usar el Sistema de Email

### En la aplicación:

1. **Dashboard** → **Reportes**

2. Haz clic en **"Enviar por Correo"**
   <i class="fas fa-envelope"></i>

3. **Ingresa el email** donde quieres recibir el reporte
   - Puede ser cualquier Gmail
   - Ej: `cliente@gmail.com`

4. **Automáticamente**:
   - ✅ Se genera el PDF
   - ✅ Se envía al correo
   - ✅ Recibes notificación de éxito

---

## 🔧 Troubleshooting

### "Error de conexión: ¿Está el servidor corriendo?"

**Solución:**
```bash
npm start
```
Asegúrate de que el servidor esté corriendo en terminal.

### "Error de autenticación en Gmail"

**Verifica:**
1. ✅ Copiaste la contraseña de APP correctamente (sin espacios)
2. ✅ La contraseña en `.env` es reciente (regenera si pasaron meses)
3. ✅ El usuario es un Gmail real (@gmail.com)

### "El servidor está corriendo pero no llega el email"

**Verifica:**
1. ✅ El correo destino es válido
2. ✅ Gmail SMTP está habilitado (normalmente sí por defecto)
3. ✅ Revisa spam/promotiones

---

## 💡 Funcionalidades Implementadas

✅ **Descarga PDF**
- Clic en "Descargar PDF"
- Se guarda en tu computadora

✅ **Envía por Email**
- Clic en "Enviar por Correo"
- Ingresa Gmail destino
- Se envía automáticamente

✅ **Formato profesional**
- Email con HTML bonito
- Logo y branding
- PDF adjunto

---

## 🎯 Flujo Completo

```
Usuario abre Reportes
    ↓
Clic en "Enviar por Correo"
    ↓
Ingresa: ejemplo@gmail.com
    ↓
Sistema genera PDF en base64
    ↓
Envía POST a http://localhost:3000/api/send-report
    ↓
Servidor recibe + Nodemailer envía por Gmail SMTP
    ↓
✅ Correo llega a ejemplo@gmail.com con PDF adjunto
    ↓
Notificación de éxito en pantalla
```

---

## 📦 Tecnologías Usadas

| Librería | Función |
|----------|---------|
| **Express** | Servidor web |
| **Nodemailer** | Envío de emails |
| **jsPDF** | Generación de PDF |
| **dotenv** | Variables de entorno |
| **CORS** | Permite requests del frontend |

---

## 🔐 Seguridad

- ✅ Contraseña guardada en `.env` (NO en el código)
- ✅ Usa autenticación de Gmail con 2FA
- ✅ Solo tu cuenta Gmail puede enviar
- ✅ Los datos no se guardan en el servidor

---

## 📋 Verificación Final

Antes de presentar al profesor:

```bash
# 1. Abre terminal
npm start

# 2. En otra terminal, prueba el servidor
curl http://localhost:3000/api/health

# 3. Deberías ver:
# {"status":"Servidor funcionando ✅"}

# 4. Abre la aplicación en navegador
# login.html → Dashboard → Reportes

# 5. Intenta enviar un reporte a tu email
```

---

## ❓ Preguntas Frecuentes

**¿Necesito cambiar archivos de la aplicación?**
- No, solo configurar `.env` e instalar dependencias

**¿Funciona con Outlook, Yahoo, etc?**
- Con este setup, solo Gmail
- Para otros, necesitarías cambiar el transporte en `server.js`

**¿Puedo usar esto en producción?**
- Con mejoras: HTTPS, validaciones adicionales, límites de rate

**¿Se puede enviar a múltiples correos?**
- Sí, modifica `server.js` para aceptar array de emails

---

## 🚀 Próximos Pasos

1. Configura Gmail (5 min)
2. Instala dependencias (2 min)
3. Inicia servidor (`npm start`)
4. Prueba enviando un reporte
5. ¡Listo para presentar al profesor! 

---

**¿Problemas?** Revisa que:
- ✅ `.env` tiene credenciales correctas
- ✅ `npm install` fue exitoso
- ✅ `npm start` muestra "Servidor funcionando"
- ✅ Puerto 3000 está disponible

**¡El sistema está listo para usar! 🎉**
