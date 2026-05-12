import { Outlet } from "react-router-dom";
import html2canvas from "html2canvas";

export default function AppLayout() {
  return (
    <>
      <header style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem 1rem', background: 'white', borderBottom: '1px solid #eee' }}>
        <h1 style={{ margin: 0 }}>MENU</h1>
        <h1>DOCKER Y CI/CD FUNCIONAN 🚀</h1>
        <button
          style={{
            padding: '0.5rem 1rem',
            background: '#e82f2fff',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontWeight: 600,
            cursor: 'pointer',
            fontSize: '1rem'
          }}
          onClick={async () => {
            const dashboard = document.querySelector('.dashboard-bg') as HTMLElement;
            if (!dashboard) {
              alert('No se encontró el dashboard para capturar.');
              return;
            }
            const canvas = await html2canvas(dashboard, { useCORS: true });
            const imgData = canvas.toDataURL('image/png');
            const link = document.createElement('a');
            link.href = imgData;
            link.download = 'dashboard.png';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          }}
        >
          Descargar imagen
        </button>         
      </header>
      <main style={{ minHeight: '100vh', background: 'transparent', margin: 0, padding: 0 }}>
        <Outlet />
      </main>
    </>
  );
}