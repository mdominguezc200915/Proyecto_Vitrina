import estilos from './Encabezado.module.css';

interface EncabezadoProps {
  busqueda: string;
  alBuscar: (texto: string) => void;
  cantidadCarrito: number;
  alVerCotizacion: () => void;
}

export function Encabezado({
  busqueda,
  alBuscar,
  cantidadCarrito,
  alVerCotizacion,
}: EncabezadoProps) {
  return (
    <header className={estilos.header}>
      <div className={estilos.contenedor}>
        <div className={estilos.marca}>
          <div className={estilos.logoBox}>MJS</div>
          <div className={estilos.tituloGrupo}>
            <h1>MJS Tecnología</h1>
            <span>Soluciones Digitales · Desde 2012</span>
          </div>
        </div>

        <div className={estilos.buscador}>
          <span>🔍</span>
          <input
            type="text"
            value={busqueda}
            onChange={(e) => alBuscar(e.target.value)}
            placeholder="Buscar portátiles, RAM, SSD, mantenimiento..."
          />
          {busqueda && (
            <button
              type="button"
              onClick={() => alBuscar('')}
              style={{
                background: 'transparent',
                border: 'none',
                color: '#94a3b8',
                cursor: 'pointer',
                fontWeight: 700,
                marginLeft: '6px',
              }}
              title="Limpiar búsqueda"
            >
              ✕
            </button>
          )}
        </div>

        <div className={estilos.acciones}>
          <button type="button" className={estilos.botonCarrito} onClick={alVerCotizacion}>
            <span>🛒 Cotización</span>
            <span className={estilos.badge}>{cantidadCarrito}</span>
          </button>
        </div>
      </div>
    </header>
  );
}