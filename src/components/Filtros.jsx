export default function Filtros({
  busqueda,
  setBusqueda,
  genero,
  setGenero,
  generos,
  orden,
  setOrden,
}) {
  return (
    <div className="filtros">
      <input
        type="text"
        placeholder="Buscar por título o autor..."
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
      />
      <select
        value={genero}
        onChange={(e) => setGenero(e.target.value)}
        aria-label="Filtrar por género"
      >
        <option value="">Todos los géneros</option>
        {generos.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
      <select
        value={orden}
        onChange={(e) => setOrden(e.target.value)}
        aria-label="Ordenar por"
      >
        <option value="original">Orden del catálogo</option>
        <option value="titulo">Título (A a Z)</option>
        <option value="precio-asc">Precio: menor a mayor</option>
        <option value="precio-desc">Precio: mayor a menor</option>
        <option value="anio-asc">Año: más antiguos primero</option>
        <option value="anio-desc">Año: más recientes primero</option>
      </select>
    </div>
  );
}