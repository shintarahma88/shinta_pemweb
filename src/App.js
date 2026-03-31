import { BrowserRouter, Routes, Route } from "react-router-dom";
import Shinta from "./pages/Shinta";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/shinta-rahmawati" element={<Shinta />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;