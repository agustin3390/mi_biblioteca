import { useState, useEffect } from "react";
import BookCard from "../components/BookCard";
import Cabecera from "../components/Cabecera";
import Filtros from "../components/Filtros";
import Paginacion from "../components/Paginacion";
import Pie from "../components/Pie";
import { useCarrito } from "../context/CarritoContext";
import { API_URL } from "../config";

const normalizar = (t) =>
  t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const POR_PAGINA = 12;

const ordenadores = {
  original: (a, b) => a.id - b.id,
  titulo: (a, b) => a.titulo.localeCompare(b.titulo, "es"),
  "precio-asc": (a, b) => a.precio - b.precio,
  "precio-desc": (a, b) => b.precio - a.precio,
  "anio-asc": (a, b) => a.anio - b.anio,
  "anio-desc": (a, b) => b.anio - a.anio,
};

const pedirLibros = () =>
  fetch(`${API_URL}/api/libros`).then((res) => {
    if (!res.ok) throw new Error("Respuesta con error");
    return res.json();
  });

export default function Tienda() {
  const { carrito, agregar } = useCarrito();

  const [libros, setLibros] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [busqueda, setBusqueda] = useState("");
  const [genero, setGenero] = useState("");
  const [orden, setOrden] = useState("original");
  const [pagina, setPagina] = useState(1);

  useEffect(() => {
    pedirLibros()
      .then((datos) => setLibros(datos))
      .catch(() =>
        setError("No se pudieron cargar los libros. ¿Está encendida la API?")
      )
      .finally(() => setCargando(false));
  }, []);

  const generos = [...new Set(libros.map((l) => l.genero))].sort();

  const librosFiltrados = libros
    .filter((l) => {
      const texto = normalizar(`${l.titulo} ${l.autor}`);
      return (
        texto.includes(normalizar(busqueda)) &&
        (genero === "" || l.genero === genero)
      );
    })
    .sort(ordenadores[orden]);

  const totalPaginas = Math.max(1, Math.ceil(librosFiltrados.length / POR_PAGINA));
  const paginaActual = Math.min(pagina, totalPaginas);
  const librosPagina = librosFiltrados.slice(
    (paginaActual - 1) * POR_PAGINA,
    paginaActual * POR_PAGINA
  );

  const cambiarPagina = (n) => {
    setPagina(n);
    document.getElementById("catalogo")?.scrollIntoView();
  };

  return (
    <>
      <Cabecera />

      <main className="pagina-catalogo">
        <h2 id="catalogo">Catálogo</h2>

        <Filtros
          busqueda={busqueda}
          setBusqueda={(v) => {
            setBusqueda(v);
            setPagina(1);
          }}
          genero={genero}
          setGenero={(v) => {
            setGenero(v);
            setPagina(1);
          }}
          generos={generos}
          orden={orden}
          setOrden={(v) => {
            setOrden(v);
            setPagina(1);
          }}
        />

        {cargando && <p>Cargando libros...</p>}
        {error && <p>{error}</p>}

        {!cargando && !error && (
          <>
            <p className="conteo">{librosFiltrados.length} libros encontrados</p>

            {librosFiltrados.length === 0 ? (
              <p>No se encontraron libros con esos filtros.</p>
            ) : (
              <div className="catalogo">
                {librosPagina.map((l) => (
                  <BookCard
                    key={l.id}
                    libro={l}
                    enCarrito={carrito.find((c) => c.id === l.id)?.cantidad || 0}
                    onAgregar={agregar}
                  />
                ))}
              </div>
            )}

            <Paginacion
              pagina={paginaActual}
              totalPaginas={totalPaginas}
              onCambiar={cambiarPagina}
            />
          </>
        )}
      </main>

      <Pie />
    </>
  );
}