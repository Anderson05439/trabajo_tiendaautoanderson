# 🚀 INSTALACIÓN Y CONFIGURACIÓN EN 5 PASOS

## ✅ Paso 1: Instalar Dependencias (2 min)

Abre **Terminal/PowerShell** en la carpeta del proyecto y ejecuta:

```bash
npm install
```

**Deberías ver:**
```
added XX packages...
```

---

## ✅ Paso 2: Obtener Contraseña de Gmail (2 min)

### 2.1 Abre tu Gmail
Accede a: https://myaccount.google.com

### 2.2 Ve a Seguridad
- Haz clic en **"Seguridad"** (lado izquierdo)
- Baja hasta encontrar **"Verificación en dos pasos"**
- Si NO ESTÁ ACTIVADA:
  - Haz clic en ella
  - Sigue las instrucciones de Google
  - Vuelve cuando esté activada

### 2.3 App passwords
- Baja más hasta encontrar **"App passwords"**
- Selecciona:
  - **App**: Mail
  - **Device**: Windows Computer (o tu SO)
- Google te mostrará: `xxxx xxxx xxxx xxxx`
- **COPIA SIN ESPACIOS**: `xxxxxxxxxxxxxxxx`

---

## ✅ Paso 3: Configurar .env (1 min)

En la carpeta del proyecto, abre el archivo `.env`:

```
GMAIL_USER=tu-email@gmail.com
GMAIL_PASSWORD=xxxx-xxxx-xxxx-xxxx
PORT=3000
```

**EJEMPLO REAL:**
```
GMAIL_USER=mauricio.ramirez@gmail.com
GMAIL_PASSWORD=abcdefghijklmnop
PORT=3000
```

**GUARDA EL ARCHIVO** (Ctrl+S)

---

## ✅ Paso 4: Verificar Configuración (1 min)

En la terminal, ejecuta:

```bash
npm run verify
```

**Debería mostrar:**
```
✅ TODAS LAS VERIFICACIONES PASARON!

Próximos pasos:
  1. npm start
  2. Abre login.html en tu navegador
  3. Ve a Reportes → Enviar por Correo
```

Si hay ❌, revisa que:
- `.env` está configurado correctamente
- `npm install` fue exitoso

---

## ✅ Paso 5: Iniciar el Servidor (∞)

En la terminal:

```bash
npm start
```

**Deberías ver:**
```
🚀 Servidor La Cacha corriendo en http://localhost:3000
📧 Sistema de correos configurado
```

**⚠️ IMPORTANTE**: Mantén esta terminal ABIERTA mientras uses la aplicación

---

## 🎉 ¡YA ESTÁ CONFIGURADO!

### Ahora puedes:

1. **Abre tu navegador**
   - Ir a: `login.html`

2. **Inicia sesión**
   - Usuario: `admin`
   - Password: `1234`

3. **Ve a Reportes**
   - Dashboard → Reportes

4. **Prueba enviar email**
   - Clic en "Enviar por Correo" 📬
   - Ingresa tu Gmail: `tu-email@gmail.com`
   - ¡Recibirás el PDF en 5 segundos!

---

## 🧪 Prueba Rápida

Para verificar que el servidor está corriendo:

```bash
# En OTRA terminal (mantén la primera abierta), ejecuta:
curl http://localhost:3000/api/health
```

**Deberías ver:**
```json
{"status":"Servidor funcionando ✅"}
```

---

## 📋 Checklist Final

- [ ] `npm install` completado
- [ ] Habilitó 2FA en Google
- [ ] Obtuvo contraseña de APP
- [ ] Configuró `.env`
- [ ] `npm run verify` pasó ✅
- [ ] `npm start` mostrando "Servidor corriendo"
- [ ] Abrió `login.html`
- [ ] Probó enviar un email

---

## ❓ Si Algo No Funciona

### "npm: no encontrado"
- Necesitas instalar Node.js desde: https://nodejs.org

### "npm install no funciona"
- Elimina `node_modules` y `package-lock.json`
- Ejecuta `npm install` de nuevo

### "Error de autenticación"
- ¿Copiaste la contraseña SIN espacios?
- ¿Es realmente una contraseña de APP (no tu contraseña normal)?

### "Servidor no inicia"
- ¿Puerto 3000 está en uso?
- Intenta: `netstat -ano | findstr :3000`
- Si algo está usando el puerto, ciérralo o cambia PORT en `.env`

### "No recibo el email"
- Verifica SPAM/Promotiones
- Espera 30 segundos (a veces llega lento)
- Revisa que Gmail tenga internet

---

## 📞 Resumen

```
Terminal 1 (SIEMPRE ABIERTA):
$ npm start
🚀 Servidor corriendo...

Terminal 2 (Verificar):
$ npm run verify
✅ Verificaciones OK

Navegador:
login.html → admin/1234 → Reportes → Enviar por Correo
```

---

## 🎓 ¡Listo para PRESENTAR!

Una vez todo esté funcionando:

1. ✅ Descarga PDFs de reportes
2. ✅ Envía emails automáticamente
3. ✅ Muestra profesionalismo
4. ✅ Impresiona al profesor

**Calificación esperada: 100% ⭐⭐⭐⭐⭐**

---

**Tiempo total: ~10 minutos**  
**Dificultad: ⭐ (muy fácil)**  
**Resultado: 🚀 Sistema profesional con email automatizado**
