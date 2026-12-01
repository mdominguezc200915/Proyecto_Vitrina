import { useState } from 'react';
import { Encabezado } from './components/Encabezado/Encabezado';
import BarraCategorias from './components/BarraCategorias/BarraCategorias';
import { TarjetaProducto } from './components/TarjetaProducto/TarjetaProducto';
import { PRODUCTOS, type Categoria, type Producto } from './data/productos';
import {
  MINIMO_ENVIO_GRATIS,
  faltaParaEnvioGratis,
  formatearPrecio,
} from './utils/precios';
import './App.css';

function App() {
  const [categoriaActiva, setCategoriaActiva] = useState<Categoria>('Todo');
  const [busqueda, setBusqueda] = useState('');
  const [cotizacion, setCotizacion] = useState<Producto[]>([]);
  const [mostrarCotizacion, setMostrarCotizacion] = useState(false);

  const normalizar = (texto: string) =>
    texto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
      
const productosFiltrados = PRODUCTOS.filter((prod) => {
    const palabrasBusqueda = normalizar(busqueda.trim())
      .split(/\s+/)
      .filter(Boolean);

    const coincideCategoria =
      palabrasBusqueda.length > 0 ||
      categoriaActiva === 'Todo' ||
      prod.categoria === categoriaActiva;

    const textoCompletoProducto = normalizar(
      `${prod.nombre} ${prod.descripcion} ${prod.categoria} ${prod.etiqueta ?? ''}`
    );

    const coincideTexto =
      palabrasBusqueda.length === 0 ||
      palabrasBusqueda.every((palabra) => textoCompletoProducto.includes(palabra));

    return coincideCategoria && coincideTexto;
  });

  const agregarProducto = (producto: Producto) => {
    setCotizacion((prev) => [...prev, producto]);
  };

  const eliminarProducto = (indice: number) => {
    setCotizacion((prev) => prev.filter((_, i) => i !== indice));
  };

  const totalCotizacion = cotizacion.reduce((acc, item) => acc + item.precio, 0);
  const faltanteEnvio = faltaParaEnvioGratis(totalCotizacion);

  return (
    <>
      <Encabezado
        busqueda={busqueda}
        alBuscar={setBusqueda}
        cantidadCarrito={cotizacion.length}
        alVerCotizacion={() => setMostrarCotizacion(!mostrarCotizacion)}
      />

      <main className="principal">
        <section className="bannerHero">
          <div className="bannerTexto">
            <span className="pildoraExperiencia">
              🏆 Más de 14 años de experiencia · Fundada en 2012
            </span>
            <h2>Venta de Portátiles, Hardware y Soporte Técnico Especializado</h2>
            <p>
              Equipos empresariales y gamer seleccionados, repotenciación con RAM y SSD de alta
              velocidad, y mantenimiento preventivo con respaldo garantizado en Bogotá.
            </p>
          </div>
        </section>

        <div className="barraEnvio">
          <span>
            🚚 Envío o domicilio técnico gratis desde{' '}
            <strong>{formatearPrecio(MINIMO_ENVIO_GRATIS)}</strong>
          </span>
          <span>
            {totalCotizacion === 0
              ? 'Agrega productos para calcular tu cotización'
              : faltanteEnvio === 0
              ? '🎉 ¡Tu cotización aplica para envío gratis!'
              : `Te faltan ${formatearPrecio(faltanteEnvio)} para envío gratis`}
          </span>
        </div>

        {mostrarCotizacion && (
          <section className="panelCotizacion">
            <h3>📋 Resumen de tu Cotización MJS ({cotizacion.length} ítems)</h3>
            {cotizacion.length === 0 ? (
              <p style={{ marginTop: '10px', color: '#64748b' }}>
                Aún no has agregado equipos ni servicios.
              </p>
            ) : (
              <>
                {cotizacion.map((item, idx) => (
                  <div key={`${item.id}-${idx}`} className="itemCotizacion">
                    <span>
                      <strong>{item.nombre}</strong> ({item.categoria})
                    </span>
                    <div>
                      <span>{formatearPrecio(item.precio)}</span>
                      <button
                        type="button"
                        className="botonQuitar"
                        onClick={() => eliminarProducto(idx)}
                      >
                        Quitar
                      </button>
                    </div>
                  </div>
                ))}
                <div
                  style={{
                    marginTop: '14px',
                    textAlign: 'right',
                    fontSize: '18px',
                    fontWeight: 800,
                    color: '#0f172a',
                  }}
                >
                  Total estimado: {formatearPrecio(totalCotizacion)}
                </div>
              </>
            )}
          </section>
        )}

        <BarraCategorias
          categoriaActiva={categoriaActiva}
          alSeleccionar={(cat) => {
            setCategoriaActiva(cat);
            setBusqueda('');
          }}
        />

        <div className="encabezadoSeccion">
          <h2>
            {busqueda.trim() !== ''
              ? `Resultados para "${busqueda}"`
              : categoriaActiva === 'Todo'
              ? 'Catálogo Completo MJS'
              : categoriaActiva}
          </h2>
          <span style={{ color: '#64748b', fontSize: '14px' }}>
            {productosFiltrados.length} resultados disponibles
          </span>
        </div>

        <section className="grilla">
          {productosFiltrados.map((producto) => (
            <TarjetaProducto
              key={producto.id}
              producto={producto}
              alAgregar={agregarProducto}
            />
          ))}
        </section>
      </main>

      <footer className="footer">
        <p>
          <strong>MJS Tecnología & Soluciones Digitales</strong> · Trayectoria desde 2012
        </p>
        <p>Venta de portátiles, hardware, gaming y mantenimiento preventivo y correctivo.</p>
      </footer>
    </>
  );
}

export default App;