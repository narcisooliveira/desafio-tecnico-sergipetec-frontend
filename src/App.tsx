import { BrowserRouter, Routes, Route } from "react-router-dom";
import NavBar  from "./components/Navbar";
import Home from "./pages/Home";
import { Clientes } from "./pages/Clientes";
import { Produtos } from "./pages/Produtos";
import { Pedidos } from "./pages/Pedidos";

function App() {
  return (
    <BrowserRouter>
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/clientes" element={<Clientes />} />
        <Route path="/produtos" element={<Produtos />} />
        <Route path="/pedidos" element={<Pedidos />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;