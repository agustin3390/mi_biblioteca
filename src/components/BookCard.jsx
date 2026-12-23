import { Link } from "react-router-dom";

export default function BookCard({ libro, enCarrito, onAgregar }) {
  const anio = libro.anio < 0 ? `${-libro.anio} a. C.` : libro.anio;
  const maximo = enCarrito >= libro.stock;

  let textoEstado = "No disponible";
  let claseEstado = "estado";
  if (libro.stock > 3) {
    textoEstado = "Disponible";
    claseEstado = "estado ok";
  } else if (libro.stock > 0) {
    textoEstado = `Quedan ${libro.stock}`;
    claseEstado = "estado poco";
  }

  return (
    <article className={libro.disponible ? "libro" : "libro agotado"}>
      <Link
        to={`/libro/${libro.id}`}
        className="enlace-portada"
        tabIndex={-1}
        aria-hidden="true"
      >
        <div className="portada">
          <img
            src={libro.imagen}
            alt=""
            loading="lazy"
            onError={(e) => (e.target.style.display = "none")}
          />
          <span className="etiqueta-precio">${libro.precio}</span>
        </div>
      </Link>
      <h3>
        <Link to={`/libro/${libro.id}`}>{libro.titulo}</Link>
      </h3>
      <p className="autor">{libro.autor}</p>
      <p className="detalle">
        {libro.genero}, {anio}
      </p>
      <p className={claseEstado}>{textoEstado}</p>
      <button
        disabled={!libro.disponible || maximo}
        onClick={() => onAgregar(libro)}
      >
        {libro.disponible && maximo ? "Máximo en el carrito" : "Agregar al carrito"}
      </button>
    </article>
  );
}