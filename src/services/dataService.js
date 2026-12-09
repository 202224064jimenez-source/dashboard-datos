
import datos from '../data/datos.json';

// Obtener los datos simulando una petición HTTP
export async function obtenerDatosVisualizacion() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(datos);
    }, 1000);
  });
}

// Procesar los datos para preparar las métricas y la tabla
export function procesarDatos(datos) {
  const totalVentas = datos.reduce(
    (total, registro) => total + registro.ventas,
    0
  );

  const totalUnidades = datos.reduce(
    (total, registro) => total + registro.unidades,
    0
  );

  return {
    registros: datos,
    totalRegistros: datos.length,
    totalVentas,
    totalUnidades
  };
}
