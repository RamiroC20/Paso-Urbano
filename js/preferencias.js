const claveTema = 'paso-urbano.tema';

export function prepararTema(boton) {
  let tema = 'light';
  try {
    if (localStorage.getItem(claveTema) === 'dark') tema = 'dark';
  } catch {
    // El selector también funciona cuando el almacenamiento está bloqueado.
  }

  function aplicarTema() {
    document.documentElement.dataset.bsTheme = tema;
    boton.setAttribute('aria-pressed', String(tema === 'dark'));
  }

  aplicarTema();
  boton.addEventListener('click', () => {
    tema = tema === 'dark' ? 'light' : 'dark';
    aplicarTema();
    try {
      localStorage.setItem(claveTema, tema);
    } catch {
      // El tema se aplica a la vista actual.
    }
  });
}
