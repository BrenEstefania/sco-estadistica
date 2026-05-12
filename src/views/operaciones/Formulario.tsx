import '../../styles/grafica01.css';
import fondo from '../../styles/viva1.jpg';
import pasajeros from '../../styles/pasajeros.jpg';
import maletas from '../../styles/maleta.png';
import avionComercial from '../../styles/avion comercial.jpg';
import avionCarga from '../../styles/avióncarga.jpg';
import avionGeneral from '../../styles/aviongeneral.png';

export default function Formulario() {
  return (
    <div
      className="fondo-estadistica dashboard-bg"
      style={{
        backgroundImage: `url(${fondo})`,
        width: '1280px',          
        height: '960px',          
        margin: '24px auto',      
        borderRadius: 18,
        overflow: 'hidden',
        boxShadow: '0 4px 32px rgba(0,0,0,0.10)',
        position: 'relative'
      }}
    >

      {/* Header */}
      <div className="header-globo">
        <img src="https://i.imgur.com/K3BVCuD.png" alt="Logo Aeropuerto" className="logo-aeropuerto" />
        <div className="aeropuerto-nombre"></div>
        <div className="fecha-mes">
          Abril<br />2025
        </div>
      </div>

      {/* Tabla */}
      <div className="contenido-estadistica">
        <table className="tabla-estadistica">
          <thead>
            <tr>
              <th>Concepto</th>
              <th colSpan={2}>Marzo</th>
            </tr>
            <tr>
              <th></th>
              <th>2024</th>
              <th>2025</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>Pasajeros</td><td></td><td></td></tr>
            <tr><td>Aviación Comercial</td><td>112,420</td><td>143,359</td></tr>
            <tr><td>Aviación General</td><td>9,923</td><td>12,026</td></tr>
            <tr className="fila-total"><td><b>Total</b></td><td><b>122,343</b></td><td><b>155,385</b></td></tr>
            <tr><td style={{ background: '#08080802', fontWeight: 'bold' }}>Operaciones</td><td style={{ background: '#08080802' }}></td><td style={{ background: '#08080802' }}></td></tr>
            <tr><td>Aviación Comercial</td><td>835</td><td>916</td></tr>
            <tr><td>Aviación General</td><td>5,784</td><td>6,634</td></tr>
            <tr><td>Carga</td><td>298</td><td>281</td></tr>
            <tr className="fila-total"><td><b>Total</b></td><td><b>6,917</b></td><td><b>7,831</b></td></tr>
            <tr><td><b>Carga (TNS)</b></td><td><b>3,109</b></td><td><b>2,837</b></td></tr>
          </tbody>
        </table>
      </div>

      {/* Columna izquierda */}
      <div className="columna-izquierda">
        {/* Total pasajeros */}
        <div className="globo globo-pasajeros">
          <div className="globo-titulo">TOTAL<br />PASAJEROS</div>
          <div className="globo-num">155,385</div>
          <div className="globo-detalle-row">
            <div><span className="globo-label">NACIONALES</span><br /><span className="globo-num-sec">152,853</span></div>
            <div><span className="globo-label">INTERNACIONALES</span><br /><span className="globo-num-sec">2,532</span></div>
          </div>
          <div className="globo-icono"><img src={maletas} alt="Maletas" /></div>
        </div>

        {/* PAX Aviación Comercial */}
        <div className="contenedor-doble-globo-izq">
          <div className="globo-pax-aviacion-horizontal" id="globo-pax-aviacion-comercial">
            <div className="globo-icono-circular"><img src={pasajeros} alt="Pasajero" /></div>
            <div className="globo-pax-horizontal-content">
              <div className="globo-titulo">PAX<br />AVIACIÓN COMERCIAL</div>
              <div className="globo-num">143,359</div>
            </div>
          </div>
          <div className="globo-pax-detalle-vertical">
            <div className="globo-pax-detalle-titulo">NACIONALES</div>
            <div className="globo-pax-detalle-num">143,037</div>
            <div className="globo-pax-detalle-titulo">INTERNACIONALES</div>
            <div className="globo-pax-detalle-num">322</div>
          </div>
        </div>

        {/* PAX Aviación General */}
        <div className="contenedor-doble-globo-izq globo-separado">
          <div className="globo-pax-aviacion-horizontal">
            <div className="globo-icono-circular"><img src={pasajeros} alt="Pasajero" /></div>
            <div className="globo-pax-horizontal-content">
              <div className="globo-titulo">PAX<br />AVIACIÓN GENERAL</div>
              <div className="globo-num">12,026</div>
            </div>
          </div>
          <div className="globo-pax-detalle-vertical">
            <div className="globo-pax-detalle-titulo">NACIONALES</div>
            <div className="globo-pax-detalle-num">9,816</div>
            <div className="globo-pax-detalle-titulo">INTERNACIONALES</div>
            <div className="globo-pax-detalle-num">2,210</div>
          </div>
        </div>
      </div>

      {/* Columna derecha */}
      <div className="columna-derecha">
        {/* Comercial */}
        <div className="contenedor-globos-operacion">
          <div className="globo-operacion-horizontal">
            <div className="globo-operacion-icono"><img src={avionComercial} alt="Avión Comercial" /></div>
            <div className="globo-operacion-info">
              <div className="globo-operacion-titulo">AVIACIÓN COMERCIAL</div>
              <div className="globo-operacion-num">916</div>
            </div>
          </div>
          <div className="globo-operacion-vertical">
            <div className="globo-operacion-detalle-titulo">NACIONALES</div>
            <div className="globo-operacion-detalle-num">901</div>
            <div className="globo-operacion-detalle-titulo">INTERNACIONALES</div>
            <div className="globo-operacion-detalle-num">15</div>
          </div>
        </div>

        {/* General */}
        <div className="contenedor-globos-operacion">
          <div className="globo-operacion-horizontal">
            <div className="globo-operacion-icono"><img src={avionGeneral} alt="Avión General" /></div>
            <div className="globo-operacion-info">
              <div className="globo-operacion-titulo">AVIACIÓN GENERAL</div>
              <div className="globo-operacion-num">6,634</div>
            </div>
          </div>
          <div className="globo-operacion-vertical">
            <div className="globo-operacion-detalle-titulo">NACIONALES</div>
            <div className="globo-operacion-detalle-num">5,585</div>
            <div className="globo-operacion-detalle-titulo">INTERNACIONALES</div>
            <div className="globo-operacion-detalle-num">1,049</div>
          </div>
        </div>

        {/* Carga */}
        <div className="contenedor-globos-operacion">
          <div className="globo-operacion-horizontal">
            <div className="globo-operacion-icono"><img src={avionCarga} alt="Avión de Carga" /></div>
            <div className="globo-operacion-info">
              <div className="globo-operacion-titulo">AVIACIÓN DE CARGA</div>
              <div className="globo-operacion-num">281</div>
            </div>
          </div>
          <div className="globo-operacion-vertical">
            <div className="globo-operacion-detalle-titulo">NACIONALES</div>
            <div className="globo-operacion-detalle-num">163</div>
            <div className="globo-operacion-detalle-titulo">INTERNACIONALES</div>
            <div className="globo-operacion-detalle-num">118</div>
          </div>
        </div>

        {/* Carga total y operaciones */}
       <div className="contenedor-doble-globo">
          <div className="globo globo-carga-operaciones">
            <div className="globo-carga-titulo">TRANSPORTE DE CARGA<br />EN TONELADAS</div>
            <div className="globo-carga-num globo-carga-num-sec">2,837</div>
            <div className="globo-carga-sub">de las cuales</div>
            <div className="fila-carga-titulos" style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
              <div style={{
                display: 'flex',
                justifyContent: 'center',
                width: '100%',
                gap: '16px',
                maxWidth: '420px',
                margin: '0 auto'
              }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <span>CARGA</span>
                  <span>NACIONAL</span>
                  <span className="numero-carga">1028.05</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                  <span>CARGA</span>
                  <span>INTERNACIONAL</span>
                  <span className="numero-carga">1809.37</span>
                </div>
              </div>
            </div>
          </div>
          <div className="globo globo-operaciones">
            <div className="globo-titulo">TOTAL<br />OPERACIONES</div>
            <div className="globo-num">7,831</div>
            <div className="globo-operaciones-detalle-grid">
              <div><span className="globo-label">NACIONALES</span><div className="globo-num-sec">6,649</div></div>
              <div><span className="globo-label">INTERNACIONALES</span><div className="globo-num-sec">1,182</div></div>
            </div>
          </div>
        </div>
      </div>

      {/* Centro */}
      <div className="circulo-central-operacional">
        <span>ESTADÍSTICA<br />OPERACIONAL</span>
      </div>
    </div>
  );
}
