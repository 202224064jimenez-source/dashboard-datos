import PanelAnalitico from './components/PanelAnalitico';
import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import TarjetaMetrica from './components/TarjetaMetrica';
import TablaDatos from './components/TablaDatos';
import {
  obtenerDatosVisualizacion,
  procesarDatos
} from './services/dataService';

import './App.css';

function App() {
  const [datos, setDatos] = useState(null);

  useEffect(() => {
    async function cargarDatos() {
      const resultado = await obtenerDatosVisualizacion();
      const datosProcesados = procesarDatos(resultado);
      setDatos(datosProcesados);
    }

    cargarDatos();
  }, []);

  if (!datos) {
    return <p>Cargando datos...</p>;
  }

  return (
    <>
      <Navbar />

      <main className="dashboard">
         <PanelAnalitico />

        <section className="tarjetas">
          <TarjetaMetrica
            titulo="Total de registros"
            valor={datos.totalRegistros}
          />

          <TarjetaMetrica
            titulo="Ventas totales"
            valor={`$${datos.totalVentas.toLocaleString('es-MX')}`}
          />

          <TarjetaMetrica
            titulo="Unidades vendidas"
            valor={datos.totalUnidades}
          />
        </section>

        <TablaDatos datos={datos.registros} />
      </main>
    </>
  );
}

export default App;