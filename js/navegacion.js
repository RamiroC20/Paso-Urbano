import { cerrarSesion, leerSesion } from './auth.js';
import { leerCarrito } from './carrito.js';
import { prepararTema } from './preferencias.js';

const raiz = new URL('../', import.meta.url);
const enlaces = [
  ['index.html', 'Inicio'],
  ['pages/zapatillas.html', 'Zapatillas urbanas'],
  ['pages/zapatos.html', 'Zapatos'],
  ['pages/botas.html', 'Botas'],
  ['pages/sandalias.html', 'Sandalias'],
  ['pages/deportivos.html', 'Calzado deportivo'],
];
const inicio = new URL('index.html', raiz);

const nav = document.createElement('nav');
nav.className = 'container navegacion';
nav.setAttribute('aria-label', 'Navegación principal');

const marca = document.createElement('a');
marca.className = 'marca';
marca.href = inicio.href;
const icono = document.createElement('span');
icono.className = 'marca-icono';
icono.setAttribute('aria-hidden', 'true');
icono.textContent = '↗';
marca.append(icono, 'Paso Urbano');
nav.append(marca);

const lista = document.createElement('ul');
lista.className = 'enlaces-tienda';
const acciones = document.createElement('ul');
acciones.className = 'acciones-tienda';
for (const [ruta, texto] of enlaces) {
  const item = document.createElement('li');
  const enlace = document.createElement('a');
  enlace.href = new URL(ruta, raiz).href;
  enlace.textContent = texto;
  const paginaActual = location.pathname === enlace.pathname;
  const inicioSinArchivo = ruta === 'index.html' && location.pathname === raiz.pathname;
  if (paginaActual || inicioSinArchivo) {
    enlace.setAttribute('aria-current', 'page');
  }
  item.append(enlace);
  lista.append(item);
}
const acceso = document.createElement('li');
const urlLogin = new URL('pages/login.html', raiz);
if (leerSesion()) {
  const botonSalir = document.createElement('button');
  botonSalir.type = 'button';
  botonSalir.className = 'btn btn-outline-secondary btn-sm';
  botonSalir.textContent = 'Cerrar sesión';
  botonSalir.addEventListener('click', () => {
    cerrarSesion();
    location.assign(urlLogin.href);
  });
  acceso.append(botonSalir);
} else {
  const enlaceLogin = document.createElement('a');
  enlaceLogin.href = urlLogin.href;
  enlaceLogin.textContent = 'Iniciar sesión';
  if (location.pathname === urlLogin.pathname) enlaceLogin.setAttribute('aria-current', 'page');
  acceso.append(enlaceLogin);
}
acciones.append(acceso);

const itemCarrito = document.createElement('li');
const enlaceCarrito = document.createElement('a');
const urlCarrito = new URL('pages/carrito.html', raiz);
enlaceCarrito.href = urlCarrito.href;
enlaceCarrito.textContent = 'Carrito ';
if (location.pathname === urlCarrito.pathname) enlaceCarrito.setAttribute('aria-current', 'page');
const contador = document.createElement('span');
contador.className = 'badge';
enlaceCarrito.append(contador);
itemCarrito.append(enlaceCarrito);
acciones.append(itemCarrito);

function actualizarContador() {
  const cantidad = leerCarrito().reduce((suma, item) => suma + item.cantidad, 0);
  contador.textContent = String(cantidad);
  enlaceCarrito.setAttribute('aria-label', `Carrito, ${cantidad} ${cantidad === 1 ? 'unidad' : 'unidades'}`);
}
actualizarContador();
window.addEventListener('carrito:actualizado', actualizarContador);
window.addEventListener('pageshow', actualizarContador);

const itemTema = document.createElement('li');
const botonTema = document.createElement('button');
botonTema.type = 'button';
botonTema.className = 'btn btn-outline-secondary btn-sm';
botonTema.textContent = 'Tema oscuro';
prepararTema(botonTema);
itemTema.append(botonTema);
acciones.append(itemTema);
nav.append(lista, acciones);
document.querySelector('#encabezado').append(nav);

const pie = document.createElement('div');
pie.className = 'container contenido-pie';
const nombreTienda = document.createElement('strong');
nombreTienda.textContent = 'Paso Urbano';
const proyecto = document.createElement('span');
proyecto.textContent = 'Proyecto de Aplicaciones Web I · Catálogo de demostración';
const repositorio = document.createElement('a');
repositorio.href = 'https://github.com/RamiroC20/Paso-Urbano';
repositorio.textContent = 'Repositorio del proyecto';
pie.append(nombreTienda, proyecto, repositorio);
document.querySelector('#pie').append(pie);
