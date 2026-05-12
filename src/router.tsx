import { BrowserRouter, Routes, Route } from "react-router-dom";
import AppLayout from "./layouts/AppLayout";
import Formulario from "./views/operaciones/Formulario";
import Grafica01 from "./components/Grafica01";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Formulario />} />
          <Route path="estadistica" element={<Grafica01 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}