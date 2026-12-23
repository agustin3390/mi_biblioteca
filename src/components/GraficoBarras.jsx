// datos: [{ etiqueta: "9 dic", valor: 1500 }, ...]
export default function GraficoBarras({ datos, formatoValor, descripcion }) {
  const ancho = 700;
  const alto = 220;
  const margen = { arriba: 18, abajo: 30, izq: 8, der: 8 };

  const n = datos.length;
  const maximo = Math.max(...datos.map((d) => d.valor), 1);
  const altoUtil = alto - margen.arriba - margen.abajo;
  const anchoBarra = (ancho - margen.izq - margen.der) / n;
  const base = margen.arriba + altoUtil;

  // Etiquetas del eje horizontal: primero, medio y último
  const indices = [...new Set([0, Math.floor((n - 1) / 2), n - 1])];

  return (
    <svg
      viewBox={`0 0 ${ancho} ${alto}`}
      className="grafico"
      role="img"
      aria-label={descripcion}
    >
      <text x={margen.izq} y={11} className="grafico-texto">
        Máximo: {formatoValor(maximo)}
      </text>

      <line
        x1={margen.izq}
        x2={ancho - margen.der}
        y1={base}
        y2={base}
        className="grafico-linea"
      />

      {datos.map((d, i) => {
        const h = d.valor > 0 ? Math.max((d.valor / maximo) * altoUtil, 2) : 0;
        return (
          <rect
            key={i}
            x={margen.izq + i * anchoBarra + 2}
            y={base - h}
            width={Math.max(anchoBarra - 4, 1)}
            height={h}
            rx="2"
            className="barra"
          >
            <title>{`${d.etiqueta}: ${formatoValor(d.valor)}`}</title>
          </rect>
        );
      })}

      {indices.map((i) => {
        const izquierda = i === 0;
        const derecha = i === n - 1;
        return (
          <text
            key={i}
            x={
              izquierda
                ? margen.izq
                : derecha
                  ? ancho - margen.der
                  : margen.izq + i * anchoBarra + anchoBarra / 2
            }
            y={alto - 8}
            textAnchor={izquierda ? "start" : derecha ? "end" : "middle"}
            className="grafico-texto"
          >
            {datos[i].etiqueta}
          </text>
        );
      })}
    </svg>
  );
}