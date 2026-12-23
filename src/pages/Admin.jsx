import { useState, useEffect } from "react";
import Cabecera from "../components/Cabecera";
import Pie from "../components/Pie";
import { fetchAdmin } from "../sesion";
import { API_URL } from "../config";

const API = `${API_URL}/api/libros`;

const vacio = {
  titulo: "",
  autor: "",
  genero: "",
  anio: "",
  precio: "",
  stock: "",
  imagen: "",
  descripcion: "",
};

export default function Admin() {
  const [libros, setLibros] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [formulario, setFormulario] = useState(vacio);
  const [editandoId, setEditandoId] = useState(null);
  const [mensaje, setMensaje] = useState(null);

  useEffect(() => {
    fetch(API)
      .then((res) => {
        if (!res.ok) throw new Error("Respuesta con error");
        return res.json();
      })
      .then((datos) => setLibros(datos))
      .catch(() =>
        setMensaje({
          texto: "No se pudieron cargar los libros. ¿Está encendida la API?",
          tipo: "error",
        })
      )
      .finally(() => setCargando(false));
  }, []);

  const recargar = () =>
    fetch(API)
      .then((res) => res.json())
      .then((datos) => setLibros(datos))
      .catch(() => {});

  const cambiarCampo = (e) =>
    setFormulario({ ...formulario, [e.target.name]: e.target.value });

  const editar = (libro) => {
    setEditandoId(libro.id);
    setFormulario({
      titulo: libro.titulo,
      autor: libro.autor,
      genero: libro.genero ?? "",
      anio: libro.anio ?? "",
      precio: libro.precio,
      stock: libro.stock,
      imagen: libro.imagen ?? "",
      descripcion: libro.descripcion ?? "",
    });
    setMensaje(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cancelar = () => {
    setEditandoId(null);
    setFormulario(vacio);
  };

  const guardar = async (e) => {
    e.preventDefault();
    const url = editandoId ? `${API}/${editandoId}` : API;

    try {
      const res = await fetchAdmin(url, {
        method: editandoId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formulario),
      });
      const datos = await res.json();

      if (!res.ok) {
        setMensaje({ texto: datos.error || "No se pudo guardar", tipo: "error" });
        return;
      }

      setMensaje({
        texto: editandoId ? "Libro actualizado" : "Libro agregado",
        tipo: "ok",
      });
      cancelar();
      recargar();
    } catch {
      setMensaje({ texto: "No se pudo conectar con el servidor", tipo: "error" });
    }
  };

  const eliminar = async (libro) => {
    if (!window.confirm(`¿Eliminar "${libro.titulo}"?`)) return;

    try {
      const res = await fetchAdmin(`${API}/${libro.id}`, { method: "DELETE" });
      const datos = await res.json();

      if (!res.ok) {
        setMensaje({ texto: datos.error || "No se pudo eliminar", tipo: "error" });
        return;
      }

      setMensaje({ texto: `Se eliminó "${libro.titulo}"`, tipo: "ok" });
      if (editandoId === libro.id) cancelar();
      recargar();
    } catch {
      setMensaje({ texto: "No se pudo conectar con el servidor", tipo: "error" });
    }
  };

  return (
    <>
      <Cabecera />

      <main className="pagina-simple ancho">
        <h2>Administración de libros</h2>

        {mensaje && (
          <p className={`mensaje ${mensaje.tipo}`} role="status">
            {mensaje.texto}
          </p>
        )}

        <form className="formulario-libro" onSubmit={guardar}>
          <h3>{editandoId ? "Editar libro" : "Agregar libro"}</h3>

          <label>
            Título
            <input name="titulo" value={formulario.titulo} onChange={cambiarCampo} required />
          </label>
          <label>
            Autor
            <input name="autor" value={formulario.autor} onChange={cambiarCampo} required />
          </label>
          <label>
            Género
            <input name="genero" value={formulario.genero} onChange={cambiarCampo} />
          </label>
          <label>
            Año
            <input name="anio" type="number" value={formulario.anio} onChange={cambiarCampo} required />
          </label>
          <label>
            Precio
            <input
              name="precio"
              type="number"
              min="0.01"
              step="0.01"
              value={formulario.precio}
              onChange={cambiarCampo}
              required
            />
          </label>
          <label>
            Stock
            <input
              name="stock"
              type="number"
              min="0"
              step="1"
              value={formulario.stock}
              onChange={cambiarCampo}
              required
            />
          </label>
          <label className="campo-ancho">
            Dirección de la portada (URL de la imagen)
            <input name="imagen" value={formulario.imagen} onChange={cambiarCampo} />
          </label>

          <label className="campo-ancho">
              Descripción
              <textarea
                name="descripcion"
                rows="4"
                maxLength="2000"
                value={formulario.descripcion}
                onChange={cambiarCampo}
              />
          </label>
          <div className="acciones-form">
            <button type="submit">
              {editandoId ? "Guardar cambios" : "Agregar libro"}
            </button>
            {editandoId && (
              <button type="button" className="secundario" onClick={cancelar}>
                Cancelar
              </button>
            )}
          </div>
        </form>

        {cargando ? (
          <p>Cargando libros...</p>
        ) : (
          <div className="tabla-contenedor">
            <table className="tabla">
              <thead>
                <tr>
                  <th>Portada</th>
                  <th>Título</th>
                  <th>Autor</th>
                  <th>Precio</th>
                  <th>Stock</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {libros.map((l) => (
                  <tr key={l.id}>
                    <td>
                      <img src={l.imagen} alt="" />
                    </td>
                    <td>{l.titulo}</td>
                    <td>{l.autor}</td>
                    <td>${l.precio}</td>
                    <td className={l.stock === 0 ? "sin-stock" : ""}>{l.stock}</td>
                    <td>
                      <div className="tabla-acciones">
                        <button className="secundario" onClick={() => editar(l)}>
                          Editar
                        </button>
                        <button className="peligro" onClick={() => eliminar(l)}>
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      <Pie />
    </>
  );
}