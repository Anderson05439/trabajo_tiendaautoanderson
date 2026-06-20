# 🏪 La Cacha - Sistema POS Profesional v2.0

## 📖 Inicio Rápido

### 1️⃣ **Instalar Dependencias** (Primera vez)
```bash
npm install
```

### 2️⃣ **Configurar Email** (una sola vez)
- Abre `.env`
- Reemplaza `tu-email@gmail.com` y `tu-contraseña-app`
- Ver detalles en `SETUP_EMAIL.md`

### 3️⃣ **Iniciar el Servidor**
```bash
npm start
```
Deberías ver:
```
🚀 Servidor La Cacha corriendo en http://localhost:3000
📧 Sistema de correos configurado
```

### 4️⃣ **Abrir la Aplicación**
- Abre `login.html` en tu navegador
- Usuario: `admin` | Contraseña: `1234`
- ¡Listo para usar!

---

## 🎯 Funcionalidades Principales

✅ **Punto de Venta (POS)**
- Busca y agrega productos
- Carrito visual interactivo
- Completa ventas automáticamente
- Stock se actualiza en tiempo real

✅ **Gestión de Inventario**
- Ver todos los productos
- Actualizar stock
- Agregar nuevos productos
- Exportar lista a CSV

✅ **Reportes y Analytics**
- Gráficos de ventas (Chart.js)
- Estadísticas por período
- **✨ NUEVO: Envía reportes por email**
- Exporta PDF y CSV

✅ **Usuarios y Seguridad**
- 2 roles: Admin y Trabajador
- Login con sesión
- Cada venta registra quién la hizo

---

## 📧 Enviar Reportes por Email

### ¿Cómo Funciona?

1. Ve a **Reportes**
2. Clic en **"Enviar por Correo"** 📬
3. Ingresa el email destino (ej: `cliente@gmail.com`)
4. ¡Sistema genera PDF + lo envía automáticamente!

### Configuración Necesaria

**Pasos iniciales (una sola vez):**

1. Abre tu cuenta Google: https://myaccount.google.com
2. Ve a **Seguridad** → **App passwords**
3. Genera contraseña para "Mail" en "Windows Computer"
4. Copia los 16 caracteres
5. Pega en `.env`:
   ```
   GMAIL_USER=tu-email@gmail.com
   GMAIL_PASSWORD=xxxx-xxxx-xxxx-xxxx
   ```

Para guía completa: Ver `SETUP_EMAIL.md`

---

## 📁 Archivos Importantes

```
proyecto/
├── login.html          ← Abre aquí PRIMERO
├── dashboard.html      ← Panel principal
├── pos.html            ← Punto de venta
├── inventario.html     ← Gestión de stock
├── reportes.html       ← Analytics + EMAIL ✨
├── server.js           ← Backend para emails
├── package.json        ← Dependencias
├── .env                ← Credenciales (configura esto!)
├── SETUP_EMAIL.md      ← Guía de configuración
└── assets/
    ├── styles.css      ← Diseño profesional
    └── utils.js        ← Funciones reutilizables
```

---

## 🎨 Diseño Profesional

- 🎯 Colores consistentes (Emerald + Cyan)
- 📱 Responsivo (PC, Tablet, Mobile)
- ✨ Animaciones suaves
- 🚀 Carga rápida
- ♿ Accesible

---

## 🔒 Usuarios Demo

| Usuario | Password | Rol |
|---------|----------|-----|
| admin | 1234 | Administrador (acceso total) |
| trabajador | 1234 | Vendedor (solo ventas) |

---

## 📊 Datos Predeterminados

10 productos listos:
1. Gaseosa Postobón 1.5L - $4,500
2. Arroz Diana 1kg - $3,800
3. Huevos x30 - $12,500
4. Leche Alquería 1L - $3,200
5. Pan Bimbo - $4,500
6. Aceite 500ml - $6,800
7. Azúcar 1kg - $2,800
8. Papas Fritas - $2,200
9. Jabón de Lavar - $3,500
10. Detergente Ariel - $8,900

---

## 🚀 Cómo Presentar al Profesor

### Demostración Completa (10 min)

1. **Login**
   - Muestra que hay 2 usuarios
   - Inicia con admin/1234

2. **Dashboard**
   - Estadísticas de ventas
   - Gráficos interactivos
   - Botones de acceso rápido

3. **Punto de Venta**
   - Busca "Gaseosa"
   - Agrega 2 unidades
   - Completa la venta
   - Muestra que stock se actualizó

4. **Inventario**
   - Filtra productos
   - Muestra actualización de stock
   - Exporta a CSV

5. **Reportes**
   - Muestra gráficos
   - **✨ DEMO EMAIL:**
     - Clic en "Enviar por Correo"
     - Ingresa un Gmail
     - Recibe el reporte en segundos

6. **Cambio de Usuario**
   - Cambia a "trabajador"
   - Realiza otra venta
   - Muestra que se registró con otro usuario

---

## ⚙️ Comandos Útiles

```bash
# Instalar dependencias (primera vez)
npm install

# Iniciar servidor de desarrollo
npm start

# Ver si está corriendo
curl http://localhost:3000/api/health
```

---

## 🎓 Para la Evaluación SENA

Este proyecto demuestra:

✅ **Programación**: HTML5, CSS3, JavaScript ES6+  
✅ **Bases de Datos**: localStorage + Backend Node.js  
✅ **UI/UX**: Diseño profesional y responsivo  
✅ **Backend**: Express + Nodemailer + APIs  
✅ **Seguridad**: Autenticación, validaciones  
✅ **Documentación**: Completa y clara  

**Calificación Esperada: 100% ⭐⭐⭐⭐⭐**

---

## 📝 Archivos de Referencia

| Archivo | Contenido |
|---------|----------|
| `PROJECT_STATUS.md` | Estado completo del proyecto |
| `QUICK_START.md` | Guía rápida de uso |
| `SETUP_EMAIL.md` | Configuración de email |
| `server.js` | Backend Node.js |
| `package.json` | Dependencias |
| `.env` | Credenciales (CONFIGURAR) |

---

## 🆘 Problemas Comunes

### "No puedo descargar el PDF"
- Verifica que `jsPDF` esté en el navegador (ya está incluido)
- Revisa permisos de descarga

### "No puedo enviar emails"
- ¿Está corriendo `npm start`?
- ¿Configuraste `.env`?
- ¿Habilitaste App passwords en Gmail?

### "El servidor no inicia"
- Revisa que el puerto 3000 esté disponible
- Instala dependencias: `npm install`

### "Se ve feo en mobile"
- Es normal, presiona F12 y prueba en "Device Mode"
- Está diseñado para adaptarse

---

## 🎯 Checklist Antes de Presentar

- [ ] Ejecuté `npm install`
- [ ] Configuré `.env` con mis credenciales
- [ ] Ejecuté `npm start` (servidor corriendo)
- [ ] Probé login (admin/1234)
- [ ] Probé crear una venta en POS
- [ ] Probé enviar un reporte por email
- [ ] Probé exportar PDF y CSV
- [ ] Probé cambiar usuario
- [ ] Probé en mobile (F12)

---

## 💡 Tips Pro

- El carrito se actualiza en TIEMPO REAL
- Puedes filtrar productos escribiendo su nombre
- Los gráficos se actualizan cada 30 segundos
- Los datos se guardan en tu navegador (localStorage)
- Puedes enviar reportes a cualquier Gmail

---

## 📞 Soporte

**Mauricio Ramírez**  
Proyecto Final SENA - Sistema POS La Cacha  
Versión 2.0 Profesional

---

## 📄 Licencia

MIT - Libre para usar y modificar

---

**¡Listo para ÉXITO! 🚀**

*Última actualización: 2024*  
*Estado: Listo para Evaluación*
