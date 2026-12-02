import type { Producto } from '../../data/productos';
import { calcularDescuento, formatearPrecio } from '../../utils/precios';
import estilos from './TarjetaProducto.module.css';

interface TarjetaProductoProps {
  producto: Producto;
  alAgregar: (producto: Producto) => void;
}

export function TarjetaProducto({ producto, alAgregar }: TarjetaProductoProps) {
  const tieneDescuento =
    typeof producto.precioAnterior === 'number' &&
    producto.precioAnterior > producto.precio;

  const descuento = tieneDescuento
    ? calcularDescuento(producto.precio, producto.precioAnterior as number)
    : 0;

  return (
    <article className={estilos.tarjeta}>
      <div className={estilos.imagenContenedor}>
        <img src={producto.imagen} alt={producto.nombre} loading="lazy" />
        {producto.etiqueta && (
          <span className={estilos.etiqueta}>{producto.etiqueta}</span>
        )}
        {descuento > 0 && (
          <span className={estilos.descuentoBadge}>-{descuento}%</span>
        )}
      </div>

      <div className={estilos.contenido}>
        <span className={estilos.categoria}>{producto.categoria}</span>
        <h3 className={estilos.titulo}>{producto.nombre}</h3>
        <p className={estilos.descripcion}>{producto.descripcion}</p>

        <div className={estilos.precios}>
          {tieneDescuento && producto.precioAnterior !== undefined && (
            <span className={estilos.precioAnterior}>
              {formatearPrecio(producto.precioAnterior)}
            </span>
          )}
          <span className={estilos.precioActual}>
            {formatearPrecio(producto.precio)}
          </span>
        </div>

        <button
          type="button"
          className={estilos.botonAgregar}
          onClick={() => alAgregar(producto)}
        >
          + Agregar a cotización
        </button>
      </div>
    </article>
  );
}