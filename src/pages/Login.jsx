import { useState } from "react";
import Cabecera from "../components/Cabecera";
import Pie from "../components/Pie";
import { guardarSesion } from "../sesion";
import { API_URL } from "../config";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const [usuario, setUsuario] = useState("");
  const [clave, setClave] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);
  const navegar = useNavigate();

  const ingresar = async (e) => {
    e.preventDefault();
    setError("");
    setEnviando(true);

    try {
      const res = await fetch(`${API_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ usuario, clave }),
      });
      const datos = await res.json();

      if (!res.ok) {
        setError(datos.error || "No se pudo iniciar sesión");
        return;
      }

      guardarSesion(datos);
      navegar(datos.rol === "admin" ? "/admin" : "/");
    } catch {
      setError("No se pudo conectar con el servidor");
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      <Cabecera />

      <main className="pagina-simple">
        <h2>Iniciar sesión</h2>

        <form className="formulario-login" onSubmit={ingresar}>
          {error && <p className="mensaje error">{error}</p>}

          <label>
            Email o Usuario
            <input
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              autoComplete="username"
              required
            />
          </label>
          <label>
            Contraseña
            <input
              type="password"
              value={clave}
              onChange={(e) => setClave(e.target.value)}
              autoComplete="current-password"
              required
            />
          </label>

          <button type="submit" disabled={enviando}>
            {enviando ? "Ingresando..." : "Ingresar"}
          </button>
        </form>
        <p className="aviso-datos">
          ¿No tienes cuenta? <Link to="/registro">Crear cuenta</Link>
        </p>
      </main>

      <Pie />
    </>
  );
}