const raiz = new URL('../', import.meta.url);
const enlaces = [
  ['index.html', 'Inicio'],
  ['pages/plantas.html', 'Plantas'],
  ['pages/macetas.html', 'Macetas'],
  ['pages/sustratos.html', 'Sustratos'],
  ['pages/herramientas.html', 'Herramientas'],
  ['pages/riego.html', 'Riego'],
];
const inicio = new URL('index.html', raiz);

const nav = document.createElement('nav');
nav.className = 'container navegacion';
nav.setAttribute('aria-label', 'Navegación principal');

const marca = document.createElement('a');
marca.className = 'marca';
marca.href = inicio.href;
marca.textContent = 'Estación Verde';
nav.append(marca);

const lista = document.createElement('ul');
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
nav.append(lista);
document.querySelector('#encabezado').append(nav);

const pie = document.createElement('div');
pie.className = 'container contenido-pie';
pie.textContent = 'Estación Verde · Proyecto de Aplicaciones Web I';
document.querySelector('#pie').append(pie);
