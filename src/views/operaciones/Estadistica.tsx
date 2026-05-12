import React from 'react';
import '../../styles/grafica01.css';

const Estadistica: React.FC = () => {
  return (
    <div>
      <div className="header">
        <div className="logo">
          <img src="/logo.png" alt="Aeropuerto Internacional de Toluca" />
        </div>

        <div className="date">
          <span>
            Marzo
            <br />
            2025
          </span>
        </div>
      </div>

      <main>
        <div className="main-circle">
          <span>ESTADÍSTICA OPERACIONAL AIT 🚀</span>
        </div>

        <section className="stats passengers">
          <h2>Total Pasajeros</h2>
          <p className="big">1,245,890</p>

          <div className="split">
            <span>Nacionales: 1,050,430</span>
            <span>Internacionales: 195,460</span>
          </div>
        </section>

        <section className="stats commercial">
          <h3>PAX Aviación Comercial</h3>
          <p>985,320</p>

          <div className="split">
            <span>Nacionales: 820,120</span>
            <span>Internacionales: 165,200</span>
          </div>
        </section>

        <section className="stats general">
          <h3>PAX Aviación General</h3>
          <p>260,570</p>

          <div className="split">
            <span>Nacionales: 230,310</span>
            <span>Internacionales: 30,260</span>
          </div>
        </section>

        <section className="operations">
          <h2>Total Operaciones</h2>
          <p className="big">18,540</p>

          <div className="split">
            <span>Nacionales: 15,240</span>
            <span>Internacionales: 3,300</span>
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
                <td>1,050,230</td>
                <td>1,245,890</td>
              </tr>

              <tr>
                <td>Aviación Comercial</td>
                <td>820,410</td>
                <td>985,320</td>
              </tr>

              <tr>
                <td>Aviación General</td>
                <td>229,820</td>
                <td>260,570</td>
              </tr>

              <tr>
                <td>Operaciones</td>
                <td>15,200</td>
                <td>18,540</td>
              </tr>

              <tr>
                <td>Aviación Comercial</td>
                <td>11,850</td>
                <td>14,300</td>
              </tr>

              <tr>
                <td>Aviación General</td>
                <td>3,350</td>
                <td>4,240</td>
              </tr>

              <tr>
                <td>Carga</td>
                <td>9,850</td>
                <td>12,420</td>
              </tr>

              <tr>
                <td>Carga (TNS)</td>
                <td>8,920</td>
                <td>10,780</td>
              </tr>
            </tbody>
          </table>
        </section>

        <section className="cargo">
          <h3>Transporte de carga en toneladas</h3>

          <p>12,420</p>

          <div className="split">
            <span>Carga Nacional: 8,960</span>
            <span>Carga Internacional: 3,460</span>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Estadistica;