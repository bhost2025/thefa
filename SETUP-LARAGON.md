# 🚀 The Freedom Art - Setup con Laragon

## Estructura de archivos preparada

```
C:\laragon\www\thefa\
├── 📁 src/                  ← Código React
├── 📁 public/               ← Imágenes y assets
├── 📁 node_modules/         ← (Se instala después)
├── 📄 package.json
├── 📄 vite.config.js
├── 📄 server.js             ← Backend Express
├── 📄 .env                  ← Configuración (LISTO)
├── 📄 DATABASE_SETUP.sql    ← Script SQL (LISTO)
└── 📄 SETUP-LARAGON.md      ← Este archivo
```

---

## ✅ PASO 1: Crear Base de Datos en phpMyAdmin

### 1.1 Abre phpMyAdmin
- **URL**: http://localhost/phpmyadmin
- **Usuario**: root
- **Contraseña**: (dejar en blanco)

### 1.2 Importar el SQL
1. Click en la pestaña **"Importar"** (arriba)
2. Click en **"Seleccionar archivo"**
3. Busca y selecciona: `C:\laragon\www\thefa\DATABASE_SETUP.sql`
4. Click en **"Ejecutar"**

✅ **La base de datos `freedom_art` está creada con:**
- Tabla `products` (5 productos de ejemplo)
- Tabla `orders`
- Tabla `newsletter_subscribers`
- Tabla `contact_messages`
- Tabla `admin_users` (usuario: `admin` / contraseña: `admin`)
- Tabla `site_settings`

---

## ✅ PASO 2: Instalar Dependencias del Proyecto

Abre **PowerShell** o **CMD** y ejecuta:

```bash
cd C:\laragon\www\thefa
npm install
```

⏳ **Esto puede tomar 2-3 minutos**

---

## ✅ PASO 3: Compilar el Frontend React

Aún en la misma terminal:

```bash
npm run build
```

✅ Esto crea la carpeta `dist/` con los archivos HTML/CSS/JS compilados.

---

## ✅ PASO 4: Iniciar el Servidor Backend (Node.js)

En **otra terminal** (mantén abierta la anterior):

```bash
cd C:\laragon\www\thefa
npm run server
```

Deberías ver:
```
🚀 Servidor de The Freedom Art escuchando en puerto 5000
📚 Base de datos: freedom_art
🔐 Admin login: POST http://localhost:5000/api/admin/login
```

---

## 🌐 ACCEDER AL PROYECTO

### Frontend (Servido por Apache/Laragon)
```
http://localhost/thefa/
```

### Admin Panel
```
http://localhost/thefa/admin/login
```
- **Usuario**: `admin`
- **Contraseña**: `admin`

### Backend API (Node.js en puerto 5000)
```
http://localhost:5000/api/health
```

Deberías ver:
```json
{"status":"ok","message":"Servidor funcionando"}
```

---

## 📋 Resumen de Puertos

| Servicio | Puerto | URL |
|----------|--------|-----|
| Apache (Frontend) | 80 | http://localhost/thefa |
| Node.js (Backend) | 5000 | http://localhost:5000 |
| MySQL | 3306 | phpMyAdmin en puerto 80 |

---

## 🔧 Verificar que todo funciona

1. **Frontend carga**: ✅ http://localhost/thefa
2. **Backend responde**: ✅ http://localhost:5000/api/health
3. **Admin accesible**: ✅ http://localhost/thefa/admin/login
4. **Puedo entrar con admin/admin**: ✅
5. **Ver productos en Dashboard**: ✅

---

## 📝 Variables de entorno (.env)

Si necesitas cambiar algo, edita `C:\laragon\www\thefa\.env`:

```env
# Puerto del servidor Node.js
PORT=5000

# Base de datos (normalmente no necesita cambios en Laragon)
DB_HOST=127.0.0.1
DB_USER=root
DB_PASSWORD=
DB_NAME=freedom_art

# Clave JWT (CAMBIAR EN PRODUCCIÓN)
JWT_SECRET=tu-clave-super-secreta-cambiar-en-produccion-2024
```

---

## 🛑 Si algo no funciona

### El frontend no carga
- Asegúrate de que Apache está corriendo en Laragon
- Verifica que la carpeta `dist/` existe

### El backend dice "Error en la base de datos"
- Verifica que MySQL está corriendo en Laragon
- Revisa que importaste el SQL correctamente
- Comprueba que `DB_NAME=freedom_art` en `.env`

### Puerto 5000 ya está en uso
Edita `.env` y cambia `PORT` a otro número (ej: 5001)

### Admin panel pide contraseña
- Usuario: `admin`
- Contraseña: `admin`
- Si no funciona, la BD no se importó correctamente

---

## 🚀 Flujo de desarrollo recomendado

Abre **2 terminales**:

**Terminal 1** (Backend):
```bash
cd C:\laragon\www\thefa
npm run server
```

**Terminal 2** (Para comandos futuros):
```bash
cd C:\laragon\www\thefa
npm run dev  # Si necesitas modo desarrollo con hot-reload
```

---

## 📚 Archivos clave

| Archivo | Propósito |
|---------|-----------|
| `server.js` | Express backend con rutas de API |
| `src/App.jsx` | Router principal de React |
| `src/admin/` | Componentes del panel admin |
| `.env` | Configuración (NO SUBIR A GIT) |
| `DATABASE_SETUP.sql` | Schema de la base de datos |
| `vite.config.js` | Configuración del builder |
| `package.json` | Dependencias y scripts |

---

## ✨ ¡Listo!

Tu proyecto está completo y funcionando. Ahora puedes:

1. ✅ Ver la tienda en http://localhost/thefa
2. ✅ Acceder al admin en http://localhost/thefa/admin/login
3. ✅ Gestionar productos, pedidos, mensajes
4. ✅ Configurar SEO y datos del sitio

**Próximos pasos** (opcional):
- Agregar más productos
- Integrar PayPal
- Customizar colores y textos
- Agregar más imágenes

---

**¿Necesitas ayuda?** Revisa los logs en las terminales para ver qué está pasando.
