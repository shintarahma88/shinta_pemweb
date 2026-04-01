import { BrowserRouter, Routes, Route } from "react-router-dom";
import Shinta from "./pages/Shinta";
import Rachel from "./pages/Rachel";
import Catherine from "./pages/Catherine";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Shinta />} />
        <Route path="/shinta-rahmawati" element={<Shinta />} />
        <Route path="/rachel" element={<Rachel />} />
        <Route path="/catherine" element={<Catherine />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;