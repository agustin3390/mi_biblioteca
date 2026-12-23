import { Navigate } from "react-router-dom";
import { leerSesion } from "../sesion";

export default function RutaProtegida({ children, rol }) {
  const sesion = leerSesion();
  if (!sesion) return <Navigate to="/login" replace />;
  if (rol && sesion.rol !== rol) return <Navigate to="/" replace />;
  return children;
}