import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Cabecera from "../components/Cabecera";
import Pie from "../components/Pie";
import { guardarSesion } from "../sesion";
import { API_URL } from "../config";

export default function Registro() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [clave, setClave] = useState("");
  const [repetir, setRepetir] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);
  const navegar = useNavigate();

  const registrar = async (e) => {
    e.preventDefault();
    setError("");

    if (clave !== repetir) {
      setError("Las contraseñas no coinciden");
      return;
    }

    setEnviando(true);
    try {
      const res = await fetch(`${API_URL}/api/registro`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, email, clave }),
      });
      const datos = await res.json();

      if (!res.ok) {
        setError(datos.error || "No se pudo crear la cuenta");
        return;
      }

      guardarSesion(datos);
      navegar("/");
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
        <h2>Crear cuenta</h2>

        <form className="formulario-login" onSubmit={registrar}>
          {error && <p className="mensaje error">{error}</p>}

          <label>
            Nombre y apellido
            <input
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              autoComplete="name"
              minLength={2}
              maxLength={100}
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              maxLength={150}
              required
            />
          </label>
          <label>
            Contraseña (mínimo 8 caracteres)
            <input
              type="password"
              value={clave}
              onChange={(e) => setClave(e.target.value)}
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>
          <label>
            Repetir contraseña
            <input
              type="password"
              value={repetir}
              onChange={(e) => setRepetir(e.target.value)}
              autoComplete="new-password"
              minLength={8}
              required
            />
          </label>

          <p className="aviso-datos">
            Es una tienda de demostración: puedes usar datos de ejemplo.
          </p>

          <button type="submit" disabled={enviando}>
            {enviando ? "Creando..." : "Crear cuenta"}
          </button>
        </form>

        <p className="aviso-datos">
          ¿Ya tienes cuenta? <Link to="/login">Iniciar sesión</Link>
        </p>
      </main>

      <Pie />
    </>
  );
}