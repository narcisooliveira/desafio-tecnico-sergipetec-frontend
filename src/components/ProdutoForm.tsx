import { useState } from "react";
import { api } from "../services/api";

const ProdutoForm = () => {
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");
  const [estoque, setEstoque] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await api.post("/produtos", {
      descricao,
      valor: Number(valor),
      quantidadeEstoque: Number(estoque),
      dataCadastro: new Date()
    });

    setDescricao("");
    setValor("");
    setEstoque("");
    alert("Produto cadastrado com sucesso!");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Novo Produto</h3>
      <input
        placeholder="Descrição"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
        required
      />
      <br />
      <input
        type="number"
        placeholder="Valor"
        value={valor}
        onChange={(e) => setValor(e.target.value)}
        required
      />
      <br />
      <input
        type="number"
        placeholder="Estoque"
        value={estoque}
        onChange={(e) => setEstoque(e.target.value)}
        required
      />
      <br />
      <button type="submit">Salvar</button>
    </form>
  );
};

export default ProdutoForm;