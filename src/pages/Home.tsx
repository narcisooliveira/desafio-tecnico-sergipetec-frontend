const Home = () => {
  return (
    <div className="container">
      <div className="card">
        <h1>Sistema de Gestão</h1>
        <p>
          Aplicação para gerenciamento de clientes, produtos e pedidos.
        </p>
      </div>

      <div className="card">
        <h3>Acesso rápido</h3>
        <button className="primary" onClick={() => window.location.href="/clientes"}>
          Clientes
        </button>{" "}
        <button className="primary" onClick={() => window.location.href="/produtos"}>
          Produtos
        </button>{" "}
        <button className="primary" onClick={() => window.location.href="/pedidos"}>
          Pedidos
        </button>
      </div>
    </div>
  );
};

export default Home;