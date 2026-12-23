export default function Paginacion({ pagina, totalPaginas, onCambiar }) {
  if (totalPaginas <= 1) return null;

  const numeros = Array.from({ length: totalPaginas }, (_, i) => i + 1);

  return (
    <nav className="paginacion" aria-label="Páginas del catálogo">
      <button
        className="secundario"
        onClick={() => onCambiar(pagina - 1)}
        disabled={pagina === 1}
      >
        Anterior
      </button>

      {numeros.map((n) => (
        <button
          key={n}
          className={n === pagina ? "" : "secundario"}
          aria-current={n === pagina ? "page" : undefined}
          onClick={() => onCambiar(n)}
        >
          {n}
        </button>
      ))}

      <button
        className="secundario"
        onClick={() => onCambiar(pagina + 1)}
        disabled={pagina === totalPaginas}
      >
        Siguiente
      </button>
    </nav>
  );
}