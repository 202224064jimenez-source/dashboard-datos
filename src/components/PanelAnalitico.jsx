import { useState } from 'react';
import { obtenerSerieDeTiempo } from '../services/dataService';

function PanelAnalitico() {
  const [datos, setDatos] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  async function consultarDatos() {
    setCargando(true);
    setError('');
    setDatos(null);

    try {
      const resultado = await obtenerSerieDeTiempo();
      setDatos(resultado);
    } catch (err) {
      setError(
        err.response
          ? 'No se pudieron obtener los datos de la API.'
          : 'Error de conexión. Verifica tu internet e inténtalo nuevamente.'
      );
    } finally {
      setCargando(false);
    }
  }

  return (
    <section className="panel-analitico">
      <h2>Panel Analítico Climático</h2>

      <p>Consulta datos meteorológicos de Ciudad de México.</p>

      <button
        onClick={consultarDatos}
        disabled={cargando}
      >
        {cargando ? 'Analizando...' : 'Consultar datos'}
      </button>

      {cargando && (
        <p className="mensaje-cargando">
          Analizando datos...
        </p>
      )}

      {error && (
        <p className="mensaje-error">
          {error}
        </p>
      )}

      {datos && (
        <div className="resultados-clima">
          <h3>Resultados obtenidos de la API</h3>

          <div className="tarjetas">
            <div className="tarjeta-metrica">
              <h3>Temperatura</h3>
              <p>{datos.temperatura} °C</p>
            </div>

            <div className="tarjeta-metrica">
              <h3>Humedad</h3>
              <p>{datos.humedad} %</p>
            </div>

            <div className="tarjeta-metrica">
              <h3>Velocidad del viento</h3>
              <p>{datos.viento} km/h</p>
            </div>
          </div>

          <p>Fecha y hora del registro: {datos.hora}</p>
        </div>
      )}
    </section>
  );
}

export default PanelAnalitico;