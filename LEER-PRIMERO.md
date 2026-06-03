# 🎨 **THE FREEDOM ART - ¡TODO LISTO!**

## ✨ Status Actual

```
✅ Código React compilado (carpeta dist/)
✅ Dependencias instaladas (node_modules/)
✅ Base de datos lista (DATABASE_SETUP.sql)
✅ Backend configurado (server.js)
✅ Variables de entorno (.env)
```

---

## 🚀 **AHORA SÍ - 3 pasos para que todo funcione:**

### **PASO 1️⃣: Crear la Base de Datos (5 minutos)**

#### 1.1 Abre phpMyAdmin
```
http://localhost/phpmyadmin
Usuario: root
Contraseña: (dejar vacío)
```

#### 1.2 Importa el SQL
1. Click en **"Importar"** (arriba)
2. Click en **"Seleccionar archivo"**
3. Selecciona: `C:\laragon\www\thefa\DATABASE_SETUP.sql`
4. Click en **"Ejecutar"**

✅ **La BD `freedom_art` se crea automáticamente con:**
- 5 productos de ejemplo
- Usuario admin: `admin` / `admin`
- Todas las tablas necesarias

---

### **PASO 2️⃣: Iniciar el Backend (1 minuto)**

#### Opción A: Doble-click en archivo
```
C:\laragon\www\thefa\INICIAR-SERVIDOR.bat
```

#### Opción B: Por terminal (PowerShell/CMD)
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

✅ **El backend está corriendo**

---

### **PASO 3️⃣: Abre el navegador** ✨

| Acceso | URL | Usuario | Contraseña |
|--------|-----|---------|-----------|
| 🏠 **Tienda** | http://localhost/thefa/ | - | - |
| 🔐 **Admin** | http://localhost/thefa/admin/login | admin | admin |
| 🧪 **API Test** | http://localhost:5000/api/health | - | - |
| 💾 **Base Datos** | http://localhost/phpmyadmin | root | (vacío) |

---

## 🎯 **Lo que puedes hacer ahora:**

### En la Tienda (http://localhost/thefa/)
- ✅ Ver página de inicio
- ✅ Ver galerí de obras
- ✅ Ver detalles de productos
- ✅ Contactar (formulario)
- ✅ Suscribirse a newsletter

### En el Admin (http://localhost/thefa/admin/login)
- ✅ Ver dashboard con estadísticas
- ✅ Crear/Editar/Eliminar productos
- ✅ Subir imágenes
- ✅ Ver pedidos y mensajes
- ✅ Configurar SEO del sitio

---

## 📂 **Carpetas importantes:**

```
C:\laragon\www\thefa\
├── dist/                    ← Frontend compilado (Apache lo sirve)
├── src/                     ← Código fuente React
├── public/                  ← Imágenes
├── server.js               ← Backend (Node.js)
├── .env                    ← Configuración (NO subir a Git)
├── DATABASE_SETUP.sql      ← Schema de BD
├── INICIAR-SERVIDOR.bat    ← Acceso rápido backend
└── node_modules/           ← Librerías instaladas
```

---

## 🔧 **Si algo no funciona:**

### ❌ "No se ve la tienda en http://localhost/thefa/"
- Verifica que Apache está corriendo en Laragon
- Revisa que existe: `C:\laragon\www\thefa\dist\index.html`

### ❌ "El admin no carga / Error de conexión"
- Asegúrate de que `npm run server` está ejecutándose
- Verifica que ves el mensaje: "Servidor escuchando en puerto 5000"
- Revisa `http://localhost:5000/api/health` en el navegador

### ❌ "Admin login no funciona (admin/admin)"
- Abre phpMyAdmin: http://localhost/phpmyadmin
- Verifica que la BD `freedom_art` existe
- Revisa la tabla `admin_users` tiene el usuario `admin`

### ❌ "Error de base de datos"
- Abre phpMyAdmin
- Vuelve a importar `DATABASE_SETUP.sql`
- Asegúrate que está seleccionada la BD `freedom_art`

### ❌ "Puerto 5000 ya está en uso"
Edita `.env` y cambia:
```
PORT=5000    ← Cambiar a 5001, 5002, etc.
```

---

## 📊 **Resumen de puertos:**

| Servicio | Puerto | Estado |
|----------|--------|--------|
| Apache | 80 | ✅ Laragon |
| Node.js Backend | 5000 | ✅ `npm run server` |
| MySQL | 3306 | ✅ Laragon |

---

## 🎓 **Próximos pasos (opcional):**

1. **Agregar productos** → Admin → Productos → Crear
2. **Customizar colores** → Editar `tailwind.config.js`
3. **Cambiar textos** → Editar componentes en `src/`
4. **Integrar PayPal** → Agregar credenciales en `.env`
5. **Agregar más imágenes** → Carpeta `public/images/`

---

## 🆘 **¿Necesitas ayuda?**

Lee estos archivos:
- `SETUP-LARAGON.md` - Instrucciones detalladas
- `INICIO-RAPIDO.txt` - Guía rápida
- Logs de la terminal cuando ejecutes `npm run server`

---

## ✅ **Checklist final:**

- [ ] Importé el SQL en phpMyAdmin
- [ ] Ejecuté `npm run server`
- [ ] Veo http://localhost/thefa/ en el navegador
- [ ] Puedo entrar al admin con admin/admin
- [ ] Veo los 5 productos en el dashboard
- [ ] La API responde en http://localhost:5000/api/health

---

**¡Está todo listo para trabajar! 🚀**

Si necesitas cambios en el frontend, avísame y ajusto el código. 🎨
