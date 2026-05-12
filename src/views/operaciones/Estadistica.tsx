import React from 'react';
import '../../styles/grafica01.css';

const Estadistica: React.FC = () => {
  return (
    <div>
      <div className="header">
        <div className="logo">
          {/* Cambia la ruta del logo si es necesario */}
          <img src="/logo.png" alt="Aeropuerto Internacional de Toluca" />
        </div>
        <div className="date">
          <span>Marzo<br />2025</span>
        </div>
      </div>
      <main>
        <div className="main-circle">
          <span>ESTADÍSTICA OPERACIONAL</span>
        </div>
        <section className="stats passengers">
          <h2>Total Pasajeros</h2>
          <p className="big">[Dato]</p>
          <div className="split">
            <span>Nacionales: [Dato]</span>
            <span>Internacionales: [Dato]</span>
          </div>
        </section>
        <section className="stats commercial">
          <h3>PAX Aviación Comercial</h3>
          <p>[Dato]</p>
          <div className="split">
            <span>Nacionales: [Dato]</span>
            <span>Internacionales: [Dato]</span>
          </div>
        </section>
        <section className="stats general">
          <h3>PAX Aviación General</h3>
          <p>[Dato]</p>
          <div className="split">
            <span>Nacionales: [Dato]</span>
            <span>Internacionales: [Dato]</span>
          </div>
        </section>
        <section className="operations">
          <h2>Total Operaciones</h2>
          <p className="big">[Dato]</p>
          <div className="split">
            <span>Nacionales: [Dato]</span>
            <span>Internacionales: [Dato]</span>
          </div>
        </section>
        <section className="table-section">
          <table>
            <thead>
              <tr>
                <th>Concepto</th>
                <th>Marzo 2024</th>
                <th>Marzo 2025</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Pasajeros</td>
                <td>[Dato]</td>
                <td>[Dato]</td>
              </tr>
              <tr>
                <td>Aviación Comercial</td>
                <td>[Dato]</td>
                <td>[Dato]</td>
              </tr>
              <tr>
                <td>Aviación General</td>
                <td>[Dato]</td>
                <td>[Dato]</td>
              </tr>
              <tr>
                <td>Operaciones</td>
                <td>[Dato]</td>
                <td>[Dato]</td>
              </tr>
              <tr>
                <td>Aviación Comercial</td>
                <td>[Dato]</td>
                <td>[Dato]</td>
              </tr>
              <tr>
                <td>Aviación General</td>
                <td>[Dato]</td>
                <td>[Dato]</td>
              </tr>
              <tr>
                <td>Carga</td>
                <td>[Dato]</td>
                <td>[Dato]</td>
              </tr>
              <tr>
                <td>Carga (TNS)</td>
                <td>[Dato]</td>
                <td>[Dato]</td>
              </tr>
            </tbody>
          </table>
        </section>
        <section className="cargo">
          <h3>Transporte de carga en toneladas</h3>
          <p>[Dato]</p>
          <div className="split">
            <span>Carga Nacional: [Dato]</span>
            <span>Carga Internacional: [Dato]</span>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Estadistica;