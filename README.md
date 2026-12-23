# 📚 Biblioteca · Tienda de libros (Front-end)

Aplicación web de una biblioteca con tienda de libros: catálogo, carrito de compras, cuentas de clientes y panel de administración.
Este repositorio contiene el **front-end** (React + Vite). Consume la API del repositorio [biblioteca-api](https://github.com/agustin3390/biblioteca-api).

🌐 **Demo:** [Ver la aplicación](https://sprightly-brigadeiros-bcfe50.netlify.app/)

---

## ✨ Funcionalidades

### Tienda
- Catálogo de libros con **búsqueda**, **filtro por género**, **orden** y **paginación**
- **Página de detalle** de cada libro, con descripción
- **Carrito de compras** en una página aparte, con ícono y contador en el encabezado
- Finalización de compra con nombre y email del comprador
- **Registro e inicio de sesión** de clientes, con pantalla "Mis pedidos"

### Administración
- Panel protegido con **login**
- Alta, edición y baja de libros
- Control de **stock** (se descuenta al comprar)
- **Historial de pedidos** y cambio de estado (pendiente, enviado, entregado)
- **Estadísticas** con gráficos: ventas por día, libros más vendidos y stock bajo

---

## 🛠️ Tecnologías

| Área | Tecnologías |
| :--- | :--- |
| **Front-end** | React · Vite · JavaScript · CSS |
| **Back-end** | Node.js · Express ([ver repositorio](https://github.com/agustin3390/biblioteca-api)) |
| **Base de datos** | MySQL |
| **Despliegue** | Netlify (front-end) · Render (API) · TiDB Cloud (base de datos) |

---

## 🚀 Cómo ejecutarlo en tu computadora

1. Cloná este repositorio y entrá a la carpeta del proyecto.
2. Instalá las dependencias:
   ```bash
   npm install
   ```
3. Configurá la URL de la API en el archivo de variables de entorno. La API local corre por defecto en `http://localhost:3001`.
4. Levantá la API siguiendo las instrucciones del repositorio [biblioteca-api](https://github.com/agustin3390/biblioteca-api).
5. Iniciá el front-end:
   ```bash
   npm run dev
   ```

---

## 👨‍💻 Autor

Desarrollado por **Agustin Gerlero**(https://github.com/agustin3390)