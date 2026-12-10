import apiClient from './apiClient';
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


// Obtener datos climáticos desde la API de Open-Meteo
export async function obtenerSerieDeTiempo() {
  const respuesta = await apiClient.get('/forecast', {
    params: {
      latitude: 19.43,
      longitude: -99.13,
      current: 'temperature_2m,relative_humidity_2m,wind_speed_10m',
      timezone: 'auto'
    }
  });

  const clima = respuesta.data.current;

  return {
    temperatura: clima.temperature_2m,
    humedad: clima.relative_humidity_2m,
    viento: clima.wind_speed_10m,
    hora: clima.time
  };
}
