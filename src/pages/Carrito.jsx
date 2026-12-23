import { useState } from "react";
import { Link } from "react-router-dom";
import Cabecera from "../components/Cabecera";
import Cart from "../components/Cart";
import Pie from "../components/Pie";
import { useCarrito } from "../context/CarritoContext";
import { API_URL } from "../config";
import { leerSesion } from "../sesion";

export default function Carrito() {
  const { carrito, total, cambiar, quitar, vaciar } = useCarrito();
  const [mensaje, setMensaje] = useState(null);
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [enviando, setEnviando] = useState(false);
  const sesion = leerSesion();
  const esCliente = sesion?.rol === "cliente";

  const finalizar = async (e) => {
    e.preventDefault();
    setEnviando(true);
    setMensaje(null);

    const cabeceras = { "Content-Type": "application/json" };
    if (esCliente) cabeceras.Authorization = `Bearer ${sesion.token}`;

    const cuerpo = {
      items: carrito.map((i) => ({ id: i.id, cantidad: i.cantidad })),
    };
    if (!esCliente) cuerpo.comprador = { nombre, email };

    try {
      const respuesta = await fetch(`${API_URL}/api/pedidos`, {
        method: "POST",
        headers: cabeceras,
        body: JSON.stringify(cuerpo),
      });
      const datos = await respuesta.json();

      if (!respuesta.ok) {
        setMensaje({
          texto: datos.error || "No se pudo registrar la compra",
          tipo: "error",
        });
        return;
      }

      setMensaje({
        texto: `¡Gracias por tu compra, ${esCliente ? sesion.usuario : nombre.trim()}! Pedido número ${datos.id}. Total: $${datos.total}`,
        tipo: "ok",
      });
      vaciar();
      setNombre("");
      setEmail("");
    } catch {
      setMensaje({
        texto: "No se pudo conectar con el servidor",
        tipo: "error",
      });
    } finally {
      setEnviando(false);
    }
  };

  return (
    <>
      <Cabecera />

      <main className="pagina-simple">
        {mensaje && (
          <p className={`mensaje ${mensaje.tipo}`} role="status">
            {mensaje.texto}
          </p>
        )}

        <Cart items={carrito} onCambiar={cambiar} onQuitar={quitar} total={total} />

        {carrito.length > 0 && (
          <form className="formulario-comprador" onSubmit={finalizar}>
            {esCliente ? (
              <>
                <h3>Comprando como {sesion.usuario}</h3>
                <p className="aviso-datos">
                  Usaremos los datos de tu cuenta. Vas a ver este pedido en "Mis
                  pedidos".
                </p>
              </>
            ) : (
              <>
                <h3>Datos del comprador</h3>
                <p className="aviso-datos">
                  <Link to="/login">Inicia sesión</Link> o{" "}
                  <Link to="/registro">crea una cuenta</Link> para seguir tus
                  pedidos, o compra como invitado.
                </p>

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
              </>
            )}

            <button type="submit" className="finalizar" disabled={enviando}>
              {enviando ? "Enviando..." : "Finalizar compra"}
            </button>
          </form>
        )}

        <Link to="/" className="volver">
          Seguir comprando
        </Link>
      </main>

      <Pie />
    </>
  );
}