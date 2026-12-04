import { claveCarrito, leerSesion } from './auth.js';

export function leerCarrito() {
  const sesion = leerSesion();
  if (!sesion) return [];
  try {
    const guardado = JSON.parse(sessionStorage.getItem(claveCarrito));
    return guardado?.email === sesion.email && Array.isArray(guardado.items) ? guardado.items : [];
  } catch {
    return [];
  }
}

function guardarCarrito(items) {
  const sesion = leerSesion();
  if (!sesion) return false;
  sessionStorage.setItem(claveCarrito, JSON.stringify({ email: sesion.email, items }));
  window.dispatchEvent(new Event('carrito:actualizado'));
  return true;
}

export function agregarProducto(producto, cantidad) {
  if (!Number.isSafeInteger(cantidad) || cantidad < 1) return false;

  const items = leerCarrito();
  const existente = items.find(item => item.id === producto.id);
  if (existente) {
    existente.cantidad += cantidad;
  } else {
    const { id, nombre, precio } = producto;
    items.push({ id, nombre, precio, cantidad });
  }
  return guardarCarrito(items);
}

export function quitarProducto(id) {
  return guardarCarrito(leerCarrito().filter(item => item.id !== id));
}

export const moneda = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' });
