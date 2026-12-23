import { Link } from "react-router-dom";

export default function Cart({ items, onCambiar, onQuitar, total }) {
  return (
    <aside className="carrito" id="carrito">
      <h2>Tu carrito</h2>

      {items.length === 0 ? (
        <p className="vacio">
          Todavía no agregaste libros. <Link to="/">Ir al catálogo</Link>
        </p>
      ) : (
        <>
          <ul>
            {items.map((i) => (
              <li key={i.id} className="item">
                <img src={i.imagen} alt="" />
                <div className="item-datos">
                  <p className="item-titulo">{i.titulo}</p>
                  <p className="item-precio">${i.precio * i.cantidad}</p>
                  <div className="cantidad">
                    <button
                      aria-label="Quitar una unidad"
                      onClick={() => onCambiar(i.id, -1)}
                    >
                      −
                    </button>
                    <span>{i.cantidad}</span>
                    <button
                      aria-label="Agregar una unidad"
                      disabled={i.cantidad >= i.stock}
                      onClick={() => onCambiar(i.id, 1)}
                    >
                      +
                    </button>
                    <button className="quitar" onClick={() => onQuitar(i.id)}>
                      Quitar
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="total">
            <span>Total</span>
            <strong>${total}</strong>
          </div>
        </>
      )}
    </aside>
  );
}