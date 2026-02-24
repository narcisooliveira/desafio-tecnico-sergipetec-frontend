import { useEffect, useState } from "react";
import { api } from "../services/api";
import type { Cliente } from "../interfaces/Cliente";

export function Clientes() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");

  async function listar() {
    const response = await api.get<Cliente[]>("/cliente");
    setClientes(response.data);
  }

  async function salvar() {
    await api.post("/cliente", { nome, email });
    setNome("");
    setEmail("");
    listar();
  }

  useEffect(() => {
    listar();
  }, []);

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

      <ul className="list">
        {clientes.map((c) => (
          <li key={c.id}>
            <span className="cliente-nome">{c.nome}</span>
            <span className="cliente-email">{c.email}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}