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
    <div>
      <h2>Clientes</h2>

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

      <ul>
        {clientes.map((c) => (
          <li key={c.id}>
            {c.nome} - {c.email}
          </li>
        ))}
      </ul>
    </div>
  );
}