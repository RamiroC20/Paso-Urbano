import { iniciarSesion, registrarCuenta } from './auth.js';

const formulario = document.querySelector('form[data-autenticacion]');
const estado = document.querySelector('#estado-formulario');
const esRegistro = formulario.dataset.autenticacion === 'registro';
const campos = Array.from(formulario.querySelectorAll('input'));
const boton = formulario.querySelector('button[type="submit"]');

function mostrarError(campo, mensaje) {
  const ayuda = document.getElementById(`${campo.id}-error`);
  ayuda.textContent = mensaje;
  ayuda.hidden = !mensaje;
  if (mensaje) campo.setAttribute('aria-invalid', 'true');
  else campo.removeAttribute('aria-invalid');
}

function validarCampo(campo) {
  const esClave = ['contrasena', 'confirmacion'].includes(campo.name);
  const valor = esClave ? campo.value : campo.value.trim();
  if (!valor) return 'Completá este campo.';
  if (campo.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) {
    return 'Ingresá un correo electrónico válido.';
  }
  if (campo.name === 'telefono' && (!/^[+\d().\s-]+$/.test(valor) || valor.replace(/\D/g, '').length < 8)) {
    return 'Ingresá un teléfono con al menos 8 dígitos.';
  }
  if (esRegistro && campo.name === 'contrasena' && (valor.length < 8 || !/\S/.test(valor))) {
    return 'Ingresá una contraseña de al menos 8 caracteres.';
  }
  if (campo.name === 'confirmacion' && valor !== formulario.elements.contrasena.value) {
    return 'Las contraseñas deben coincidir.';
  }
  return '';
}

formulario.addEventListener('input', evento => {
  const campo = evento.target;
  if (campo.getAttribute('aria-invalid') === 'true') mostrarError(campo, validarCampo(campo));
});

formulario.addEventListener('submit', async evento => {
  evento.preventDefault();
  if (boton.disabled) return;
  estado.textContent = '';
  let primerError;

  for (const campo of campos) {
    const error = validarCampo(campo);
    mostrarError(campo, error);
    if (error && !primerError) primerError = campo;
  }
  if (primerError) {
    estado.textContent = 'Revisá los campos marcados.';
    primerError.focus();
    return;
  }

  const datos = new FormData(formulario);
  const contrasena = datos.get('contrasena');
  datos.delete('contrasena');
  datos.delete('confirmacion');
  const perfil = Object.fromEntries(Array.from(datos, ([clave, valor]) => [clave, valor.trim()]));
  perfil.email = perfil.email.toLowerCase();

  boton.disabled = true;
  try {
    if (esRegistro) {
      if (await registrarCuenta(perfil, contrasena)) {
        location.assign('./login.html?registro=ok');
        return;
      }
      mostrarError(formulario.elements.email, 'Ya existe una cuenta con este correo.');
      estado.textContent = 'Revisá el correo electrónico.';
      formulario.elements.email.focus();
    } else if (await iniciarSesion(perfil.email, contrasena)) {
      location.assign('../index.html');
    } else {
      estado.textContent = 'El correo o la contraseña son incorrectos.';
    }
  } catch {
    estado.textContent = 'No se pudo completar la operación. Volvé a intentarlo.';
  } finally {
    boton.disabled = false;
  }
});

const parametros = new URLSearchParams(location.search);
if (!esRegistro && parametros.get('registro') === 'ok') {
  estado.textContent = 'Tu cuenta de prueba está lista. Ya podés iniciar sesión.';
} else if (!esRegistro && parametros.get('motivo') === 'carrito') {
  estado.textContent = 'Iniciá sesión para usar el carrito.';
}
