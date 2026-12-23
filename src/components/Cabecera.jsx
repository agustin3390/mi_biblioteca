import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { leerSesion, cerrarSesion } from "../sesion";
import { useCarrito } from "../context/CarritoContext";
import pareja from "../assets/pareja.png";

export default function Cabecera() {
  const { cantidad } = useCarrito();
  const [sesion, setSesion] = useState(leerSesion);
  const navegar = useNavigate();

  const salir = () => {
    cerrarSesion();
    setSesion(null);
    navegar("/");
  };

  return (
    <header className="cabecera">
      <div className="marca">
        <h1>Flora & Migue  </h1>
        <img src={pareja} alt="Logo de la biblioteca" className="logo" />
      </div>
      <nav className="menu">
        <NavLink to="/" end>
          Catálogo
        </NavLink>

        {sesion?.rol === "admin" && (
        <>
            <NavLink to="/pedidos">Historial</NavLink>
            <NavLink to="/estadisticas">Estadísticas</NavLink>
            <NavLink to="/admin">Administración</NavLink>
        </>
      )}

      {sesion?.rol === "cliente" && (
          <NavLink to="/mis-pedidos">Mis pedidos</NavLink>
        )}

        {sesion ? (
          <button className="enlace-menu" onClick={salir}>
            Salir
          </button>
        ) : (
          <NavLink to="/login">Ingresar</NavLink>
        )}

        <Link
          to="/carrito"
          className="icono-carrito"
          aria-label={`Carrito: ${cantidad} ${cantidad === 1 ? "libro" : "libros"}`}
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="8" cy="21" r="1" />
            <circle cx="19" cy="21" r="1" />
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
          </svg>
          <span className={cantidad > 0 ? "contador lleno" : "contador"}>
            {cantidad}
          </span>
        </Link>
      </nav>
    </header>
  );
}