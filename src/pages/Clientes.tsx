import { useEffect, useState } from "react";
import { api } from "../services/api";
import type { Cliente } from "../interfaces/Cliente";
import formatarData from "../Shared/DateFormat";

export function Clientes() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [busca, setBusca] = useState("");

  async function listar() {
    const response = await api.get<Cliente[]>("/cliente");
    setClientes(response.data);
  }

  async function salvar() {
    if (!nome || !email) return;

    await api.post("/cliente", { nome, email });
    setNome("");
    setEmail("");
    listar();
  }

  useEffect(() => {
    listar();
  }, []);

  const clientesFiltrados = clientes.filter((c) =>
    c.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="container">
      <div className="page-header">
        <h1>Clientes</h1>
      </div>

      <input
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button onClick={salvar}>Salvar</button>

      {/* Campo de busca */}
      <input
        placeholder="Buscar cliente por nome..."
        value={busca}
        onChange={(e) => setBusca(e.target.value)}
        style={{ marginTop: "20px", marginLeft: 100, width: "200px" }}
      />

      {/* Lista */}
      <ul className="list">
        {clientesFiltrados.map((c) => (
          <li key={c.id}>
            <span className="cliente-nome">{c.nome}</span>
            <span className="cliente-email">{c.email}</span>
            <span className="cliente-data-cadastro">Criado em: {c.dataCadastro ? formatarData(c.dataCadastro) : "Data indisponível"}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}