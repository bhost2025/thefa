// Funciones para hacer llamadas al backend /api/admin/*
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Obtener token del localStorage
export const getToken = () => localStorage.getItem('admin_token');

// Headers con autenticación
const getHeaders = () => ({
  'Authorization': `Bearer ${getToken()}`,
  'Content-Type': 'application/json'
});

// ========== AUTENTICACIÓN ==========

export const login = async (username, password) => {
  const res = await fetch(`${API_URL}/admin/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Error en login');
  }

  const data = await res.json();
  localStorage.setItem('admin_token', data.token);
  localStorage.setItem('admin_username', data.username);
  return data;
};

export const logout = () => {
  localStorage.removeItem('admin_token');
  localStorage.removeItem('admin_username');
};

export const getUsername = () => localStorage.getItem('admin_username');

// ========== DASHBOARD ==========

export const getDashboardStats = async () => {
  const res = await fetch(`${API_URL}/admin/dashboard`, {
    headers: getHeaders()
  });

  if (!res.ok) throw new Error('Error al obtener estadísticas');
  return res.json();
};

// ========== PRODUCTOS ==========

export const getProducts = async () => {
  const res = await fetch(`${API_URL}/admin/products`, {
    headers: getHeaders()
  });

  if (!res.ok) throw new Error('Error al obtener productos');
  return res.json();
};

export const getProduct = async (id) => {
  const res = await fetch(`${API_URL}/products/${id}`);

  if (!res.ok) throw new Error('Producto no encontrado');
  return res.json();
};

export const createProduct = async (product) => {
  const res = await fetch(`${API_URL}/admin/products`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(product)
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Error al crear producto');
  }

  return res.json();
};

export const updateProduct = async (id, product) => {
  const res = await fetch(`${API_URL}/admin/products/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(product)
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Error al actualizar producto');
  }

  return res.json();
};

export const deleteProduct = async (id) => {
  const res = await fetch(`${API_URL}/admin/products/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Error al eliminar producto');
  }

  return res.json();
};

// ========== SUBIDA DE IMÁGENES ==========

export const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append('image', file);

  const res = await fetch(`${API_URL}/admin/upload`, {
    method: 'POST',
    headers: { 'Authorization': `Bearer ${getToken()}` },
    body: formData
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Error al subir imagen');
  }

  return res.json();
};

// ========== CONFIGURACIÓN DEL SITIO ==========

export const getSettings = async () => {
  const res = await fetch(`${API_URL}/admin/settings`, {
    headers: getHeaders()
  });

  if (!res.ok) throw new Error('Error al obtener configuración');
  return res.json();
};

export const updateSettings = async (settings) => {
  const res = await fetch(`${API_URL}/admin/settings`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify(settings)
  });

  if (!res.ok) {
    const error = await res.json();
    throw new Error(error.error || 'Error al actualizar configuración');
  }

  return res.json();
};

// ========== MENSAJES Y CONTACTO ==========

export const getMessages = async () => {
  const res = await fetch(`${API_URL}/admin/messages`, {
    headers: getHeaders()
  });

  if (!res.ok) throw new Error('Error al obtener mensajes');
  return res.json();
};

export const markMessageAsRead = async (id) => {
  const res = await fetch(`${API_URL}/admin/messages/${id}`, {
    method: 'PUT',
    headers: getHeaders(),
    body: JSON.stringify({ is_read: true })
  });

  if (!res.ok) throw new Error('Error al marcar mensaje');
  return res.json();
};

export const deleteMessage = async (id) => {
  const res = await fetch(`${API_URL}/admin/messages/${id}`, {
    method: 'DELETE',
    headers: getHeaders()
  });

  if (!res.ok) throw new Error('Error al eliminar mensaje');
  return res.json();
};

// ========== PEDIDOS ==========

export const getOrders = async () => {
  const res = await fetch(`${API_URL}/admin/orders`, {
    headers: getHeaders()
  });

  if (!res.ok) throw new Error('Error al obtener pedidos');
  return res.json();
};

// ========== NEWSLETTER ==========

export const getSubscribers = async () => {
  const res = await fetch(`${API_URL}/admin/newsletter`, {
    headers: getHeaders()
  });

  if (!res.ok) throw new Error('Error al obtener suscriptores');
  return res.json();
};
