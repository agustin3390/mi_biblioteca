import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import BookCard from "../components/BookCard";
import Cabecera from "../components/Cabecera";
import Pie from "../components/Pie";
import { useCarrito } from "../context/CarritoContext";
import { API_URL } from "../config";

export default function Detalle() {
  const { id } = useParams();
  // key={id}: al cambiar de libro, la pantalla se crea de cero
  return <DetalleLibro key={id} id={id} />;
}

function DetalleLibro({ id }) {
  const { carrito, agregar } = useCarrito();
  const [libro, setLibro] = useState(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelado = false;
    window.scrollTo(0, 0);

    fetch(`${API_URL}/api/libros/${id}`)
      .then((res) => {
        if (res.status === 404) throw new Error("no-existe");
        if (!res.ok) throw new Error("fallo");
        return res.json();
      })
      .then((datos) => {
        if (!cancelado) setLibro(datos);
      })
      .catch((e) => {
        if (!cancelado) {
          setError(
            e.message === "no-existe"
              ? "No encontramos ese libro."
              : "No se pudo cargar el libro. ¿Está encendida la API?"
          );
        }
      })
      .finally(() => {
        if (!cancelado) setCargando(false);
      });

    return () => {
      cancelado = true;
    };
  }, [id]);
  
  const cantidadEnCarrito = (libroId) =>
    carrito.find((c) => c.id === libroId)?.cantidad || 0;

  let contenido = null;

  if (libro && !cargando && !error) {
    const anio = libro.anio < 0 ? `${-libro.anio} a. C.` : libro.anio;
    const maximo = cantidadEnCarrito(libro.id) >= libro.stock;

    let textoEstado = "No disponible";
    let claseEstado = "estado";
    if (libro.stock > 3) {
      textoEstado = "Disponible";
      claseEstado = "estado ok";
    } else if (libro.stock > 0) {
      textoEstado = `Quedan ${libro.stock}`;
      claseEstado = "estado poco";
    }

    contenido = (
      <>
        <article className="detalle-libro">
          <div className="portada portada-grande">
            <img
              src={libro.imagen}
              alt={`Portada de ${libro.titulo}`}
              onError={(e) => (e.target.style.display = "none")}
            />
          </div>

          <div className="detalle-info">
            <h2>{libro.titulo}</h2>
            <p className="detalle-autor">de {libro.autor}</p>
            <p className="detalle-meta">
              {libro.genero}, {anio}
            </p>
            <p className="detalle-precio">${libro.precio}</p>
            <p className={claseEstado}>{textoEstado}</p>

            <h3 className="detalle-subtitulo">Descripción</h3>
              <p className="detalle-descripcion">
                {libro.descripcion || "Este libro todavía no tiene descripción."}
              </p>

            <button
              disabled={!libro.disponible || maximo}
              onClick={() => agregar(libro)}
            >
              {libro.disponible && maximo
                ? "Máximo en el carrito"
                : "Agregar al carrito"}
            </button>
          </div>
        </article>

        {libro.otros.length > 0 && (
          <section className="otros-libros">
            <h3>Otros libros de {libro.autor}</h3>
            <div className="catalogo">
              {libro.otros.map((l) => (
                <BookCard
                  key={l.id}
                  libro={l}
                  enCarrito={cantidadEnCarrito(l.id)}
                  onAgregar={agregar}
                />
              ))}
            </div>
          </section>
        )}
      </>
    );
  }

  return (
    <>
      <Cabecera />

      <main className="pagina-catalogo">
        <Link to="/" className="volver">
          Volver al catálogo
        </Link>

        {cargando && <p>Cargando libro...</p>}
        {error && <p>{error}</p>}
        {contenido}
      </main>

      <Pie />
    </>
  );
}