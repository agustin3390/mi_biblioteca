import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Cabecera from "../components/Cabecera";
import GraficoBarras from "../components/GraficoBarras";
import Pie from "../components/Pie";
import { fetchConSesion } from "../sesion";
import { API_URL } from "../config";

const dinero = (n) => `$${Number(n).toFixed(2)}`;

// "2026-12-09" -> "9 dic"
const etiquetaDia = (dia) => {
  const [a, m, d] = dia.split("-").map(Number);
  return new Date(a, m - 1, d).toLocaleDateString("es-AR", {
    day: "numeric",
    month: "short",
  });
};

export default function Estadisticas() {
  const [datos, setDatos] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchConSesion(`${API_URL}/api/estadisticas`)
      .then((res) => {
        if (!res.ok) throw new Error("Respuesta con error");
        return res.json();
      })
      .then((d) => setDatos(d))
      .catch(() =>
        setError("No se pudieron cargar las estadísticas. ¿Está encendida la API?")
      );
  }, []);

  let contenido = null;

  if (datos) {
    const { resumen, ventasPorDia, masVendidos, stockBajo, umbralStock } = datos;

    const totalPeriodo = ventasPorDia.reduce((s, d) => s + d.total, 0);
    const hayVentas = totalPeriodo > 0;
    const maxUnidades = Math.max(...masVendidos.map((l) => l.unidades), 1);

    contenido = (
      <>
        <div className="tarjetas">
          <div className="tarjeta">
            <span>Total vendido</span>
            <strong>{dinero(resumen.total)}</strong>
          </div>
          <div className="tarjeta">
            <span>Pedidos</span>
            <strong>{resumen.pedidos}</strong>
          </div>
          <div className="tarjeta">
            <span>Libros vendidos</span>
            <strong>{resumen.unidades}</strong>
          </div>
          <div className="tarjeta">
            <span>Promedio por pedido</span>
            <strong>{dinero(resumen.promedio)}</strong>
          </div>
        </div>

        <section className="panel">
          <h3>Ventas de los últimos 30 días</h3>
          <p className="panel-nota">
            Total del período: {dinero(totalPeriodo)}. Pasa el mouse por una
            barra para ver el detalle de ese día.
          </p>
          {hayVentas ? (
            <GraficoBarras
              datos={ventasPorDia.map((d) => ({
                etiqueta: etiquetaDia(d.dia),
                valor: d.total,
              }))}
              formatoValor={dinero}
              descripcion="Gráfico de barras con las ventas de cada uno de los últimos 30 días"
            />
          ) : (
            <p>Todavía no hay ventas en los últimos 30 días.</p>
          )}
        </section>

        <div className="paneles-dos">
          <section className="panel">
            <h3>Libros más vendidos</h3>
            <p className="panel-nota">Por cantidad de unidades.</p>
            {masVendidos.length === 0 ? (
              <p>Todavía no hay ventas.</p>
            ) : (
              <ol className="ranking">
                {masVendidos.map((l) => (
                  <li key={l.id}>
                    <div className="ranking-texto">
                      <Link to={`/libro/${l.id}`}>{l.titulo}</Link>
                      <span>
                        {l.unidades} {l.unidades === 1 ? "unidad" : "unidades"}
                      </span>
                    </div>
                    <div className="ranking-barra">
                      <div style={{ width: `${(l.unidades / maxUnidades) * 100}%` }} />
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </section>

          <section className="panel">
            <h3>Stock bajo</h3>
            <p className="panel-nota">
              Libros con {umbralStock} copias o menos.
            </p>
            {stockBajo.length === 0 ? (
              <p>Todos los libros tienen stock suficiente.</p>
            ) : (
              <ul className="lista-stock">
                {stockBajo.map((l) => (
                  <li key={l.id}>
                    <Link to={`/libro/${l.id}`}>{l.titulo}</Link>
                    <span className={l.stock === 0 ? "stock-agotado" : "stock-poco"}>
                      {l.stock === 0 ? "Agotado" : `Quedan ${l.stock}`}
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="panel-nota">
              <Link to="/admin">Reponer stock en Administración</Link>
            </p>
          </section>
        </div>
      </>
    );
  }

  return (
    <>
      <Cabecera />

      <main className="pagina-simple ancho">
        <h2>Estadísticas</h2>

        {error && <p>{error}</p>}
        {!datos && !error && <p>Cargando estadísticas...</p>}
        {contenido}
      </main>

      <Pie />
    </>
  );
}