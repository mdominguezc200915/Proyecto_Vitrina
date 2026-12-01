export type Categoria =
  | 'Todo'
  | 'Portátiles'
  | 'Componentes & RAM'
  | 'Monitores & Periféricos'
  | 'Servicio Técnico';

export interface Producto {
  id: number;
  nombre: string;
  categoria: Exclude<Categoria, 'Todo'>;
  descripcion: string;
  precio: number;
  precioAnterior?: number;
  imagen: string;
  etiqueta?: string;
}

export const PRODUCTOS: Producto[] = [
  {
    id: 1,
    nombre: 'Lenovo ThinkPad T480 Empresarial',
    categoria: 'Portátiles',
    descripcion: 'Intel Core i5 8va Gen, 16GB RAM DDR4, SSD NVMe 512GB, Pantalla 14" Full HD.',
    precio: 1450000,
    precioAnterior: 1750000,
    imagen: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80',
    etiqueta: 'Más Vendido',
  },
  {
    id: 2,
    nombre: 'Acer Nitro 5 Gaming RTX',
    categoria: 'Portátiles',
    descripcion: 'Ryzen 7, 16GB RAM, SSD 1TB, NVIDIA GeForce RTX 3050, Pantalla 144Hz.',
    precio: 3690000,
    precioAnterior: 4100000,
    imagen: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80',
    etiqueta: 'Oferta Gamer',
  },
  {
    id: 3,
    nombre: 'Dell Latitude 7450 Ultrabook',
    categoria: 'Portátiles',
    descripcion: 'Chasis en fibra de carbono, Core i7, 16GB RAM, SSD 512GB, teclado retroiluminado.',
    precio: 1680000,
    imagen: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 4,
    nombre: 'Memoria RAM DDR4 16GB 3200MHz Crucial',
    categoria: 'Componentes & RAM',
    descripcion: 'Módulo SODIMM de alto rendimiento para potenciar portátiles y Mini PCs.',
    precio: 185000,
    precioAnterior: 220000,
    imagen: 'https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=600&q=80',
    etiqueta: 'Instalación Gratis',
  },
  {
    id: 5,
    nombre: 'SSD NVMe M.2 Kingston 1TB PCIe 4.0',
    categoria: 'Componentes & RAM',
    descripcion: 'Velocidad de lectura hasta 3.500 MB/s. Incluye migración de sistema operativo.',
    precio: 295000,
    precioAnterior: 350000,
    imagen: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 6,
    nombre: 'Monitor Gamer Curvo 27" 165Hz FHD',
    categoria: 'Monitores & Periféricos',
    descripcion: 'Panel IPS sin bordes, 1ms de respuesta, soporte HDMI y DisplayPort.',
    precio: 890000,
    precioAnterior: 1050000,
    imagen: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 7,
    nombre: 'Kit Teclado Mecánico RGB + Mouse Ergonómico',
    categoria: 'Monitores & Periféricos',
    descripcion: 'Switches táctiles silenciosos y mouse de alta precisión ideal para oficina y gaming.',
    precio: 210000,
    imagen: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 8,
    nombre: 'Mantenimiento Preventivo Completo + Pasta Térmica',
    categoria: 'Servicio Técnico',
    descripcion: 'Limpieza interna profunda, cambio de pasta térmica de alta conductividad y optimización.',
    precio: 95000,
    precioAnterior: 120000,
    imagen: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&w=600&q=80',
    etiqueta: 'Garantía MJS',
  },
  {
    id: 9,
    nombre: 'Diagnóstico, Formateo y Licenciamiento Windows/Office',
    categoria: 'Servicio Técnico',
    descripcion: 'Respaldo de información, instalación limpia de Windows 11 Pro y suite ofimática.',
    precio: 85000,
    imagen: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
  },
];