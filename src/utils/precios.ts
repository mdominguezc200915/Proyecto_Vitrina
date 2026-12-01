export const MINIMO_ENVIO_GRATIS: number = 150000;

export function formatearPrecio(valor: number): string {
  const valorFormateado = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
  }).format(valor);

  return valorFormateado;
}

export function calcularDescuento(
  precioConDescuento: number,
  precioOriginal: number,
): number {
  if (precioOriginal <= 0 || precioConDescuento >= precioOriginal) {
    return 0;
  }

  const descuento =
    ((precioOriginal - precioConDescuento) / precioOriginal) * 100;
  return Math.round(descuento);
}

export function faltaParaEnvioGratis(valor: number) {
  if (valor >= MINIMO_ENVIO_GRATIS) {
    return 0;
  }

  let valorFaltante = MINIMO_ENVIO_GRATIS - valor;
  return valorFaltante;
}
