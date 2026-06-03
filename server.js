const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mysql = require('mysql2/promise');
const jwt = require('jsonwebtoken');
const bcryptjs = require('bcryptjs');
const multer = require('multer');
const nodemailer = require('nodemailer');
const path = require('path');
const fs = require('fs');

dotenv.config({ path: path.join(__dirname, '.env') });

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'tu-clave-super-secreta-cambiar-en-produccion';

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));
app.use(express.static(path.join(__dirname, 'dist'))); // Servir frontend

// Configurar multer para subida de imágenes
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, 'public/images/artworks');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'artwork-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    if (mimetype && extname) {
      return cb(null, true);
    }
    cb(new Error('Solo se permiten imágenes: jpeg, jpg, png, webp'));
  }
});

// Pool de conexión MySQL
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'freedom_art',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// Inicializar tablas de la base de datos
async function initializeDatabase() {
  try {
    const conn = await pool.getConnection();

    // Crear tabla site_settings si no existe
    await conn.query(`
      CREATE TABLE IF NOT EXISTS site_settings (
        setting_key VARCHAR(100) PRIMARY KEY,
        setting_value LONGTEXT,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    // Crear tabla newsletter_subscribers si no existe
    await conn.query(`
      CREATE TABLE IF NOT EXISTS newsletter_subscribers (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        is_active TINYINT DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    // Crear tabla contact_messages si no existe
    await conn.query(`
      CREATE TABLE IF NOT EXISTS contact_messages (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        subject VARCHAR(255) NOT NULL,
        message LONGTEXT NOT NULL,
        is_read TINYINT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    conn.release();
  } catch (error) {
    console.error('Error inicializando base de datos:', error);
  }
}

// Llamar a inicializar cuando el servidor inicie
initializeDatabase();

// Middleware de autenticación
const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Token no proporcionado' });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (error) {
    return res.status(401).json({ error: 'Token inválido' });
  }
};

// ========== RUTAS PÚBLICAS ==========

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Servidor funcionando' });
});

// GET todos los productos
app.get('/api/products', async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const rows = await conn.query('SELECT * FROM products ORDER BY id');
    conn.release();
    res.json(rows[0]);
  } catch (error) {
    console.error('Error en GET /api/products:', error);
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

// GET producto por ID
app.get('/api/products/:id', async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const [rows] = await conn.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    conn.release();

    if (!rows[0]) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }

    // Parsear JSON si es necesario
    if (rows[0].materials && typeof rows[0].materials === 'string') {
      rows[0].materials = JSON.parse(rows[0].materials);
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Error en GET /api/products/:id:', error);
    res.status(500).json({ error: 'Error al obtener producto' });
  }
});

// POST suscripción newsletter
app.post('/api/newsletter', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email requerido' });
  }

  try {
    const conn = await pool.getConnection();
    await conn.query(
      'INSERT INTO newsletter_subscribers (email, is_active) VALUES (?, 1) ON DUPLICATE KEY UPDATE is_active = 1',
      [email]
    );
    conn.release();
    res.json({ message: 'Suscripción exitosa' });
  } catch (error) {
    console.error('Error en POST /api/newsletter:', error);
    res.status(500).json({ error: 'Error al suscribirse' });
  }
});

// POST mensaje de contacto
app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  if (!name || !email || !subject || !message) {
    return res.status(400).json({ error: 'Todos los campos son requeridos' });
  }

  try {
    const conn = await pool.getConnection();

    // Save message to database
    await conn.query(
      'INSERT INTO contact_messages (name, email, subject, message, is_read) VALUES (?, ?, ?, ?, 0)',
      [name, email, subject, message]
    );

    // Get contact email from settings
    const [settings] = await conn.query('SELECT setting_value FROM site_settings WHERE setting_key = "contact_email"');
    const contactEmail = settings.length > 0 ? settings[0].setting_value : null;

    conn.release();

    // Send email if configured
    if (contactEmail && process.env.SMTP_HOST) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: process.env.SMTP_PORT || 587,
          secure: process.env.SMTP_SECURE === 'true',
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
          }
        });

        await transporter.sendMail({
          from: process.env.SMTP_FROM || email,
          to: contactEmail,
          subject: `New Contact: ${subject}`,
          html: `<p><strong>From:</strong> ${name} (${email})</p><p><strong>Subject:</strong> ${subject}</p><p><strong>Message:</strong></p><p>${message.replace(/\n/g, '<br>')}</p>`
        });
      } catch (emailError) {
        console.error('Error sending email:', emailError);
        // Don't fail the request if email fails
      }
    }

    res.json({ message: 'Message sent successfully' });
  } catch (error) {
    console.error('Error en POST /api/contact:', error);
    res.status(500).json({ error: 'Error al enviar mensaje' });
  }
});

// POST crear orden PayPal (stub)
app.post('/api/create-paypal-order', async (req, res) => {
  const { productId, quantity, amount } = req.body;
  // TODO: Integrar con PayPal SDK
  res.json({ orderId: 'TEST-' + Date.now() });
});

// ========== RUTAS DE ADMIN ==========

// POST login
app.post('/api/admin/login', async (req, res) => {
  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Usuario y contraseña requeridos' });
  }

  try {
    const conn = await pool.getConnection();
    const [rows] = await conn.query('SELECT * FROM admin_users WHERE username = ?', [username]);
    conn.release();

    if (rows.length === 0) {
      return res.status(401).json({ error: 'Usuario o contraseña incorrectos' });
    }

    const adminUser = rows[0];
    const isPasswordValid = await bcryptjs.compare(password, adminUser.password_hash);

    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Usuario o contraseña incorrectos' });
    }

    const token = jwt.sign({ id: adminUser.id, username: adminUser.username }, JWT_SECRET, {
      expiresIn: '24h'
    });

    res.json({ token, username: adminUser.username });
  } catch (error) {
    console.error('Error en POST /api/admin/login:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

// GET dashboard stats (protegido)
app.get('/api/admin/dashboard', authMiddleware, async (req, res) => {
  try {
    const conn = await pool.getConnection();

    const [productCount] = await conn.query('SELECT COUNT(*) as count FROM products');
    const [orderCount] = await conn.query('SELECT COUNT(*) as count FROM orders WHERE status = "pending"');
    const [messageCount] = await conn.query('SELECT COUNT(*) as count FROM contact_messages WHERE is_read = 0');
    const [subscriberCount] = await conn.query('SELECT COUNT(*) as count FROM newsletter_subscribers WHERE is_active = 1');

    conn.release();

    res.json({
      totalProducts: productCount[0].count,
      pendingOrders: orderCount[0].count,
      unreadMessages: messageCount[0].count,
      totalSubscribers: subscriberCount[0].count
    });
  } catch (error) {
    console.error('Error en GET /api/admin/dashboard:', error);
    res.status(500).json({ error: 'Error al obtener estadísticas' });
  }
});

// GET todos los productos (admin)
app.get('/api/admin/products', authMiddleware, async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const [rows] = await conn.query('SELECT * FROM products ORDER BY id DESC');
    conn.release();
    res.json(rows);
  } catch (error) {
    console.error('Error en GET /api/admin/products:', error);
    res.status(500).json({ error: 'Error al obtener productos' });
  }
});

// POST nuevo producto (admin)
app.post('/api/admin/products', authMiddleware, async (req, res) => {
  const {
    title, artist, price, image_url, technique, dimensions,
    width, height, year, description, materials, care_instructions
  } = req.body;

  if (!title || !price || !image_url) {
    return res.status(400).json({ error: 'Campos requeridos: title, price, image_url' });
  }

  try {
    const conn = await pool.getConnection();
    const [result] = await conn.query(
      `INSERT INTO products
       (title, artist, price, image_url, technique, dimensions, width, height, year, description, materials, care_instructions, in_stock)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
      [
        title, artist, price, image_url, technique, dimensions,
        width, height, year, description,
        Array.isArray(materials) ? JSON.stringify(materials) : materials,
        care_instructions
      ]
    );
    conn.release();

    res.json({ id: result.insertId, message: 'Producto creado' });
  } catch (error) {
    console.error('Error en POST /api/admin/products:', error);
    res.status(500).json({ error: 'Error al crear producto' });
  }
});

// PUT actualizar producto (admin)
app.put('/api/admin/products/:id', authMiddleware, async (req, res) => {
  const {
    title, artist, price, image_url, technique, dimensions,
    width, height, year, description, materials, care_instructions
  } = req.body;

  try {
    const conn = await pool.getConnection();
    await conn.query(
      `UPDATE products SET
       title=?, artist=?, price=?, image_url=?, technique=?, dimensions=?,
       width=?, height=?, year=?, description=?, materials=?, care_instructions=?
       WHERE id=?`,
      [
        title, artist, price, image_url, technique, dimensions,
        width, height, year, description,
        Array.isArray(materials) ? JSON.stringify(materials) : materials,
        care_instructions, req.params.id
      ]
    );
    conn.release();

    res.json({ message: 'Producto actualizado' });
  } catch (error) {
    console.error('Error en PUT /api/admin/products/:id:', error);
    res.status(500).json({ error: 'Error al actualizar producto' });
  }
});

// DELETE producto (admin)
app.delete('/api/admin/products/:id', authMiddleware, async (req, res) => {
  try {
    const conn = await pool.getConnection();
    await conn.query('DELETE FROM products WHERE id=?', [req.params.id]);
    conn.release();

    res.json({ message: 'Producto eliminado' });
  } catch (error) {
    console.error('Error en DELETE /api/admin/products/:id:', error);
    res.status(500).json({ error: 'Error al eliminar producto' });
  }
});

// POST subir imagen (admin)
app.post('/api/admin/upload', authMiddleware, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No se subió ninguna imagen' });
  }

  const imageUrl = `http://localhost:${PORT}/images/artworks/${req.file.filename}`;
  res.json({ url: imageUrl, filename: req.file.filename });
});

// GET configuración del sitio (público)
app.get('/api/settings', async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const [rows] = await conn.query('SELECT setting_key, setting_value FROM site_settings');
    conn.release();

    const settings = {};
    rows.forEach(row => {
      settings[row.setting_key] = row.setting_value;
    });

    res.json(settings);
  } catch (error) {
    console.error('Error en GET /api/settings:', error);
    res.status(500).json({ error: 'Error al obtener configuración' });
  }
});

// GET configuración del sitio (admin)
app.get('/api/admin/settings', authMiddleware, async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const [rows] = await conn.query('SELECT setting_key, setting_value FROM site_settings');
    conn.release();

    const settings = {};
    rows.forEach(row => {
      settings[row.setting_key] = row.setting_value;
    });

    res.json(settings);
  } catch (error) {
    console.error('Error en GET /api/admin/settings:', error);
    res.status(500).json({ error: 'Error al obtener configuración' });
  }
});

// PUT actualizar configuración del sitio (admin)
app.put('/api/admin/settings', authMiddleware, async (req, res) => {
  const settings = req.body;

  try {
    const conn = await pool.getConnection();

    for (const [key, value] of Object.entries(settings)) {
      await conn.query(
        'INSERT INTO site_settings (setting_key, setting_value) VALUES (?, ?) ON DUPLICATE KEY UPDATE setting_value = ?',
        [key, value, value]
      );
    }

    conn.release();
    res.json({ message: 'Configuración actualizada' });
  } catch (error) {
    console.error('Error en PUT /api/admin/settings:', error);
    res.status(500).json({ error: 'Error al actualizar configuración' });
  }
});

// GET mensajes de contacto (admin)
app.get('/api/admin/messages', authMiddleware, async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const [rows] = await conn.query('SELECT * FROM contact_messages ORDER BY id DESC');
    conn.release();
    res.json(rows);
  } catch (error) {
    console.error('Error en GET /api/admin/messages:', error);
    res.status(500).json({ error: 'Error al obtener mensajes' });
  }
});

// PUT marcar mensaje como leído (admin)
app.put('/api/admin/messages/:id', authMiddleware, async (req, res) => {
  try {
    const conn = await pool.getConnection();
    await conn.query('UPDATE contact_messages SET is_read = 1 WHERE id = ?', [req.params.id]);
    conn.release();
    res.json({ message: 'Mensaje marcado como leído' });
  } catch (error) {
    console.error('Error en PUT /api/admin/messages/:id:', error);
    res.status(500).json({ error: 'Error al actualizar mensaje' });
  }
});

// DELETE mensaje (admin)
app.delete('/api/admin/messages/:id', authMiddleware, async (req, res) => {
  try {
    const conn = await pool.getConnection();
    await conn.query('DELETE FROM contact_messages WHERE id = ?', [req.params.id]);
    conn.release();
    res.json({ message: 'Mensaje eliminado' });
  } catch (error) {
    console.error('Error en DELETE /api/admin/messages/:id:', error);
    res.status(500).json({ error: 'Error al eliminar mensaje' });
  }
});

// GET pedidos (admin)
app.get('/api/admin/orders', authMiddleware, async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const [rows] = await conn.query(`
      SELECT o.*, p.title as product_title
      FROM orders o
      LEFT JOIN products p ON o.product_id = p.id
      ORDER BY o.id DESC
    `);
    conn.release();
    res.json(rows);
  } catch (error) {
    console.error('Error en GET /api/admin/orders:', error);
    res.status(500).json({ error: 'Error al obtener pedidos' });
  }
});

// GET suscriptores newsletter (admin)
app.get('/api/admin/newsletter', authMiddleware, async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const [rows] = await conn.query('SELECT * FROM newsletter_subscribers WHERE is_active = 1 ORDER BY id DESC');
    conn.release();
    res.json(rows);
  } catch (error) {
    console.error('Error en GET /api/admin/newsletter:', error);
    res.status(500).json({ error: 'Error al obtener suscriptores' });
  }
});

// SPA Fallback - cualquier ruta no-API va a index.html (para React Router)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'dist', 'index.html'));
});

// Manejo de errores general
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: err.message || 'Error en el servidor' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor de The Freedom Art escuchando en puerto ${PORT}`);
  console.log(`📚 Base de datos: ${process.env.DB_NAME || 'freedom_art'}`);
  console.log(`🔐 Admin login: POST http://localhost:${PORT}/api/admin/login`);
});

module.exports = app;
