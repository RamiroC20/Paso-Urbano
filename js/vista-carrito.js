import { leerSesion } from './auth.js';
import { leerCarrito, moneda, quitarProducto } from './carrito.js';

const lista = document.querySelector('#items-carrito');
const resumen = document.querySelector('#resumen-carrito');
const total = document.querySelector('#total-carrito');
const estado = document.querySelector('#estado-carrito');
const acceso = document.querySelector('#acceso-carrito');
const plantilla = document.querySelector('#plantilla-item');

function mostrarCarrito() {
  const items = leerCarrito();
  acceso.hidden = Boolean(leerSesion());
  resumen.hidden = items.length === 0;
  estado.textContent = !acceso.hidden
    ? 'Iniciá sesión para ver tu carrito.'
    : items.length === 0 ? 'Tu carrito está vacío.' : '';
  lista.replaceChildren(...items.map(crearFila));
  total.textContent = moneda.format(items.reduce((suma, item) => suma + item.precio * item.cantidad, 0));
}

function crearFila(item) {
  const fila = plantilla.content.firstElementChild.cloneNode(true);
  fila.querySelector('h2').textContent = item.nombre;
  fila.querySelector('[data-unidades]').textContent = `${item.cantidad} × ${moneda.format(item.precio)}`;
  fila.querySelector('[data-subtotal]').textContent = `Subtotal: ${moneda.format(item.precio * item.cantidad)}`;

  const quitar = fila.querySelector('button');
  quitar.setAttribute('aria-label', `Eliminar ${item.nombre} del carrito`);
  quitar.addEventListener('click', () => {
    try {
      const indice = Array.from(lista.children).indexOf(fila);
      if (!quitarProducto(item.id)) return mostrarCarrito();
      mostrarCarrito();
      estado.textContent = lista.children.length
        ? `${item.nombre} se eliminó del carrito.`
        : 'Tu carrito está vacío.';
      const filaActiva = lista.children[Math.min(indice, lista.children.length - 1)];
      const foco = filaActiva?.querySelector('button') ?? estado;
      foco.focus();
    } catch {
      estado.textContent = 'No se pudo eliminar el producto. Volvé a intentarlo.';
    }
  });
  return fila;
}

window.addEventListener('pageshow', mostrarCarrito);
mostrarCarrito();
