import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <div className="navbar">
      <Link to="/">Home</Link>
      <Link to="/clientes">Clientes</Link>
      <Link to="/produtos">Produtos</Link>
      <Link to="/pedidos">Pedidos</Link>
    </div>
  );
};

export default NavBar;