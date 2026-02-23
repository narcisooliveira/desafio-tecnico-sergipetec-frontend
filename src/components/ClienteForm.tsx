import { useState } from "react";
import { api } from "../services/api";

const ClienteForm = () => {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await api.post("/clientes", {
      nome,
      email,
      dataCadastro: new Date()
    });

    setNome("");
    setEmail("");
    alert("Cliente cadastrado com sucesso!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Novo Cliente</h3>
      <input
        placeholder="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        required
      />
      <br />
      <input
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <br />
      <button type="submit">Salvar</button>
    </form>
  );
};

export default ClienteForm;