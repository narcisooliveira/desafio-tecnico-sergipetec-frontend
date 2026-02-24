import { useEffect, useState } from "react";
import { api } from "../services/api";
import type { Produto } from "../interfaces/Produto";

export function Produtos() {
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState<number>(0);
  const [quantidadeEstoque, setQuantidadeEstoque] = useState<number>(0);
  const [filtro, setFiltro] = useState("");

  async function listar() {
    const response = await api.get<Produto[]>("/produto");
    setProdutos(response.data);
  }

  async function buscarPorDescricao() {
    if (!filtro) {
      listar();
      return;
    }

    const response = await api.get<Produto[]>(
      `/produto?descricao=${filtro}`
    );
    setProdutos(response.data);
  }

  async function salvar() {
    await api.post("/produto", {
      descricao,
      valor,
      quantidadeEstoque,
    });

    setDescricao("");
    setValor(0);
    setQuantidadeEstoque(0);

    listar();
  }

  useEffect(() => {
    listar();
  }, []);

  return (
    <div className="container">
      <div className="page-header">
        <h1>Produtos</h1>
      </div>

      <h3>Cadastrar Produto</h3>

      <input
        placeholder="Descrição"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
      />

      <input
        type="number"
        placeholder="Valor"
        value={valor}
        onChange={(e) => setValor(Number(e.target.value))}
      />

      <input
        type="number"
        placeholder="Quantidade em Estoque"
        value={quantidadeEstoque}
        onChange={(e) => setQuantidadeEstoque(Number(e.target.value))}
      />

      <button onClick={salvar}>Salvar</button>

      <hr />

      <h3>Buscar Produto</h3>

      <input
        placeholder="Buscar por descrição"
        value={filtro}
        onChange={(e) => setFiltro(e.target.value)}
      />

      <button onClick={buscarPorDescricao}>Buscar</button>

      <hr />

      <h3>Lista de Produtos</h3>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Descrição</th>
            <th>Valor</th>
            <th>Estoque</th>
          </tr>
        </thead>
        <tbody>
          {produtos.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.descricao}</td>
              <td>R$ {p.valor.toFixed(2)}</td>
              <td>{p.quantidadeEstoque}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}