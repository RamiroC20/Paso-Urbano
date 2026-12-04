export const claveCarrito = 'paso-urbano.carrito';

const claveCuentas = 'paso-urbano.cuentas';
const claveSesion = 'paso-urbano.sesion';

export function leerSesion() {
  try {
    return JSON.parse(sessionStorage.getItem(claveSesion));
  } catch {
    return null;
  }
}

export function cerrarSesion() {
  sessionStorage.removeItem(claveCarrito);
  sessionStorage.removeItem(claveSesion);
}

function leerCuentas() {
  return JSON.parse(localStorage.getItem(claveCuentas)) ?? [];
}

async function derivarClave(contrasena, sal) {
  const bytes = new TextEncoder();
  const clave = await crypto.subtle.importKey(
    'raw', bytes.encode(contrasena), 'PBKDF2', false, ['deriveBits']
  );
  const resultado = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', iterations: 210000, salt: new Uint8Array(sal) },
    clave,
    256
  );
  return Array.from(new Uint8Array(resultado), byte => byte.toString(16).padStart(2, '0')).join('');
}

export async function registrarCuenta(perfil, contrasena) {
  const sal = Array.from(crypto.getRandomValues(new Uint8Array(16)));
  const resumen = await derivarClave(contrasena, sal);
  const cuentas = leerCuentas();
  if (cuentas.some(cuenta => cuenta.email === perfil.email)) return false;
  cuentas.push({ ...perfil, sal, resumen });
  localStorage.setItem(claveCuentas, JSON.stringify(cuentas));
  return true;
}

export async function iniciarSesion(email, contrasena) {
  const cuenta = leerCuentas().find(cuenta => cuenta.email === email);
  if (!cuenta || await derivarClave(contrasena, cuenta.sal) !== cuenta.resumen) return false;
  if (leerSesion()?.email !== cuenta.email) sessionStorage.removeItem(claveCarrito);
  sessionStorage.setItem(claveSesion, JSON.stringify({ email: cuenta.email, nombre: cuenta.nombre }));
  return true;
}
