import { useState, useEffect } from "react";
import Cabecera from "../components/Cabecera";
import Pie from "../components/Pie";
import { fetchConSesion } from "../sesion";
import { API_URL } from "../config";

const ESTADOS = ["pendiente", "enviado", "entregado"];
const NOMBRES = {
  pendiente: "Pendiente",
  enviado: "Enviado",
  entregado: "Entregado",
};

export default function Historial({
  titulo = "Historial de pedidos",
  ruta = "/api/pedidos",
  esAdmin = true,
}) {
  const [pedidos, setPedidos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [filtro, setFiltro] = useState("todos");
  const [mensaje, setMensaje] = useState(null);

  useEffect(() => {
    fetchConSesion(`${API_URL}${ruta}`)
      .then((res) => {
        if (!res.ok) throw new Error("Respuesta con error");
        return res.json();
      })
      .then((datos) => setPedidos(datos))
      .catch(() =>
        setError("No se pudieron cargar los pedidos. ¿Está encendida la API?")
      )
      .finally(() => setCargando(false));
  }, [ruta]);

  const cambiarEstado = async (id, estado) => {
    setMensaje(null);
    try {
      const res = await fetchConSesion(`${API_URL}/api/pedidos/${id}/estado`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ estado }),
      });
      const datos = await res.json();

      if (!res.ok) {
        setMensaje({
          texto: datos.error || "No se pudo cambiar el estado",
          tipo: "error",
        });
        return;
      }

      setPedidos((prev) =>
        prev.map((p) => (p.id === id ? { ...p, estado } : p))
      );
    } catch {
      setMensaje({
        texto: "No se pudo conectar con el servidor",
        tipo: "error",
      });
    }
  };

  const visibles =
    filtro === "todos" ? pedidos : pedidos.filter((p) => p.estado === filtro);
  const suma = visibles.reduce((s, p) => s + p.total, 0);

  return (
    <>
      <Cabecera />

      <main className="pagina-simple">
        <h2>{titulo}</h2>

        {mensaje && (
          <p className={`mensaje ${mensaje.tipo}`} role="status">
            {mensaje.texto}
          </p>
        )}

        {cargando && <p>Cargando pedidos...</p>}
        {error && <p>{error}</p>}
        {!cargando && !error && pedidos.length === 0 && (
          <p>
            {esAdmin
              ? "Todavía no hay pedidos."
              : "Todavía no hiciste ninguna compra con tu cuenta."}
          </p>
        )}

        {pedidos.length > 0 && (
          <>
            <div className="barra-pedidos">
              <p className="conteo">
                {visibles.length} pedidos,{" "}
                {esAdmin ? "total vendido" : "total gastado"}: $
                {suma.toFixed(2)}
              </p>

              {esAdmin && (
                <select
                  className="selector-estado"
                  value={filtro}
                  onChange={(e) => setFiltro(e.target.value)}
                  aria-label="Filtrar por estado"
                >
                  <option value="todos">Todos los estados</option>
                  {ESTADOS.map((e) => (
                    <option key={e} value={e}>
                      {NOMBRES[e]}
                    </option>
                  ))}
                </select>
              )}
            </div>

            {visibles.length === 0 && <p>No hay pedidos con ese estado.</p>}

            <div className="pedidos">
              {visibles.map((p) => (
                <article key={p.id} className="pedido">
                  <div className="pedido-cabecera">
                    <h3>Pedido número {p.id}</h3>

                    {esAdmin ? (
                      <select
                        className={`selector-estado ${p.estado}`}
                        value={p.estado}
                        onChange={(e) => cambiarEstado(p.id, e.target.value)}
                        aria-label={`Estado del pedido ${p.id}`}
                      >
                        {ESTADOS.map((e) => (
                          <option key={e} value={e}>
                            {NOMBRES[e]}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span className={`estado-pedido ${p.estado}`}>
                        {NOMBRES[p.estado] ?? p.estado}
                      </span>
                    )}

                    <span>
                      {new Date(p.fecha).toLocaleString("es-AR", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </span>
                  </div>

                  {esAdmin && (
                    <p className="pedido-comprador">
                      {p.nombre
                        ? `${p.nombre}, ${p.email}`
                        : "Comprador no registrado"}
                    </p>
                  )}

                  <ul>
                    {p.items.map((i) => (
                      <li key={i.libro_id}>
                        <span>
                          {i.titulo} x {i.cantidad}
                        </span>
                        <span>${(i.precio_unitario * i.cantidad).toFixed(2)}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="pedido-total">
                    Total: <strong>${p.total.toFixed(2)}</strong>
                  </p>
                </article>
              ))}
            </div>
          </>
        )}
      </main>

      <Pie />
    </>
  );
}