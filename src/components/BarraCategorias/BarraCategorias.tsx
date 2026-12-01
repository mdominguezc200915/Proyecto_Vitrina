import type { Categoria } from '../../data/productos';
import estilos from './BarraCategorias.module.css';

interface BarraCategoriasProps {
  categoriaActiva: Categoria;
  alSeleccionar: (categoria: Categoria) => void;
}

const CATEGORIAS: Categoria[] = [
  'Todo',
  'Portátiles',
  'Componentes & RAM',
  'Monitores & Periféricos',
  'Servicio Técnico',
];

function BarraCategorias({ categoriaActiva, alSeleccionar }: BarraCategoriasProps) {
  return (
    <nav className={estilos.barra} aria-label="Categorías de productos">
      {CATEGORIAS.map((cat) => (
        <button
          key={cat}
          type="button"
          onClick={() => alSeleccionar(cat)}
          className={`${estilos.chip} ${categoriaActiva === cat ? estilos.activo : ''}`}
        >
          {cat}
        </button>
      ))}
    </nav>
  );
}

export default BarraCategorias;