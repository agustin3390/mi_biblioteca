import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CarritoProvider } from "./context/CarritoContext";
import Tienda from "./pages/Tienda";
import Detalle from "./pages/Detalle";
import Carrito from "./pages/Carrito";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import Historial from "./pages/Historial";
import Admin from "./pages/Admin";
import RutaProtegida from "./components/RutaProtegida";
import Estadisticas from "./pages/Estadisticas";

export default function App() {
  return (
    <BrowserRouter>
      <CarritoProvider>
        <Routes>
          <Route path="/" element={<Tienda />} />
          <Route path="/libro/:id" element={<Detalle />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route
            path="/mis-pedidos"
            element={
              <RutaProtegida rol="cliente">
                <Historial
                  titulo="Mis pedidos"
                  ruta="/api/mis-pedidos"
                  esAdmin={false}
                />
              </RutaProtegida>
            }
          />
          <Route
            path="/pedidos"
            element={
              <RutaProtegida rol="admin">
                <Historial />
              </RutaProtegida>
            }
          />
          <Route
            path="/estadisticas"
            element={
              <RutaProtegida rol="admin">
                <Estadisticas />
              </RutaProtegida>
            }
          />
          <Route
            path="/admin"
            element={
              <RutaProtegida rol="admin">
                <Admin />
              </RutaProtegida>
            }
          />
        </Routes>
      </CarritoProvider>
    </BrowserRouter>
  );
}