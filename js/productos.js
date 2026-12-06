import { agregarProducto, moneda } from './carrito.js';

const grilla = document.querySelector('#productos');
const estado = document.querySelector('#estado-catalogo');
const categoria = grilla.dataset.categoria;
const raiz = new URL('../', import.meta.url);

const plantilla = document.createElement('template');
plantilla.innerHTML = `
  <article class="card producto">
    <div class="producto-foto"><img loading="lazy"></div>
    <div class="card-body producto-detalle">
      <h2 class="h5 card-title"></h2>
      <p class="card-text"></p>
      <p class="producto-precio"></p>
      <div class="btn-group producto-cantidad" role="group">
        <button type="button" class="btn btn-outline-secondary" data-restar disabled>−</button>
        <output class="producto-unidades" aria-live="polite">1</output>
        <button type="button" class="btn btn-outline-secondary" data-sumar>+</button>
      </div>
      <button type="button" class="btn btn-destacado" data-agregar>Agregar al carrito</button>
    </div>
  </article>
`;

function crearTarjeta(producto) {
  const tarjeta = plantilla.content.firstElementChild.cloneNode(true);
  tarjeta.dataset.producto = producto.id;
  const imagen = tarjeta.querySelector('img');
  imagen.src = new URL(producto.imagen.archivo, raiz).href;
  imagen.alt = producto.imagen.alt;
  imagen.style.left = `${producto.imagen.columna * -100}%`;
  imagen.style.top = `${producto.imagen.fila * -100}%`;
  tarjeta.querySelector('h2').textContent = producto.nombre;
  tarjeta.querySelector('.card-text').textContent = producto.descripcion;
  tarjeta.querySelector('.producto-precio').textContent = moneda.format(producto.precio);

  const grupo = tarjeta.querySelector('.producto-cantidad');
  const unidades = grupo.querySelector('output');
  const restar = grupo.querySelector('[data-restar]');
  const sumar = grupo.querySelector('[data-sumar]');
  grupo.setAttribute('aria-label', `Cantidad de ${producto.nombre}`);
  restar.setAttribute('aria-label', `Restar una unidad de ${producto.nombre}`);
  sumar.setAttribute('aria-label', `Sumar una unidad de ${producto.nombre}`);

  let cantidad = 1;
  function cambiarCantidad(incremento) {
    cantidad = Math.max(1, cantidad + incremento);
    unidades.value = cantidad;
    restar.disabled = cantidad === 1;
  }

  restar.addEventListener('click', () => cambiarCantidad(-1));
  sumar.addEventListener('click', () => cambiarCantidad(1));
  tarjeta.querySelector('[data-agregar]').addEventListener('click', () => {
    try {
      if (!agregarProducto(producto, cantidad)) {
        location.assign(new URL('pages/login.html?motivo=carrito', raiz).href);
        return;
      }
      estado.textContent = `Agregaste ${cantidad} × ${producto.nombre} al carrito.`;
      cambiarCantidad(1 - cantidad);
    } catch {
      estado.textContent = 'No se pudo agregar el producto. Volvé a intentarlo.';
    }
  });
  return tarjeta;
}

async function cargarCatalogo() {
  grilla.setAttribute('aria-busy', 'true');

  try {
    const respuesta = await fetch(new URL('data/productos.json', raiz));
    if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);

    const productos = await respuesta.json();
    const seleccion = productos.filter(producto => producto.categoria === categoria);
    grilla.replaceChildren(...seleccion.map(crearTarjeta));
    estado.textContent = seleccion.length
      ? `${seleccion.length} productos.`
      : 'No hay productos disponibles en esta categoría.';
  } catch {
    estado.textContent = 'No se pudo cargar el catálogo. Volvé a intentar recargando la página.';
  } finally {
    grilla.setAttribute('aria-busy', 'false');
  }
}

cargarCatalogo();
