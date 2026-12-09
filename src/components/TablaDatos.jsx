function TablaDatos({ datos }) {
  return (
    <div className="tabla-contenedor">
      <h2>Detalle de datos</h2>

      <table>
        <thead>
          <tr>
            <th>Mes</th>
            <th>Categoría</th>
            <th>Ventas</th>
            <th>Unidades</th>
          </tr>
        </thead>

        <tbody>
          {datos.map((registro) => (
            <tr key={registro.id}>
              <td>{registro.mes}</td>
              <td>{registro.categoria}</td>
              <td>${registro.ventas.toLocaleString('es-MX')}</td>
              <td>{registro.unidades}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TablaDatos;