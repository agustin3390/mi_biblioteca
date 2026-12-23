const CLAVE = "sesion";

export function leerSesion() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE));
  } catch {
    return null;
  }
}

export function guardarSesion(sesion) {
  localStorage.setItem(CLAVE, JSON.stringify(sesion));
}

export function cerrarSesion() {
  localStorage.removeItem(CLAVE);
}

// Igual que fetch, pero agrega el token; si venció, te manda al login
export async function fetchAdmin(url, opciones = {}) {
  const sesion = leerSesion();
  const res = await fetch(url, {
    ...opciones,
    headers: {
      ...(opciones.headers || {}),
      Authorization: `Bearer ${sesion?.token}`,
    },
  });

  if (res.status === 401) {
    cerrarSesion();
    window.location.href = "/login";
  }
  return res;
}

export { fetchAdmin as fetchConSesion };