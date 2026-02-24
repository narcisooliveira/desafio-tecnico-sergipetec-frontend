import { useEffect, useState } from "react";
import { api } from "../services/api";
import type { Cliente } from "../interfaces/Cliente";
import type { Produto } from "../interfaces/Produto";

interface ItemPedido {
  produtoId: number;
  descricao: string;
  valor: number;
  quantidade: number;
  desconto: number;
}

export function Pedidos() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [clienteId, setClienteId] = useState<number | null>(null);

  const [produtoSelecionado, setProdutoSelecionado] = useState<number | null>(null);
  const [quantidade, setQuantidade] = useState<number>(1);
  const [desconto, setDesconto] = useState<number>(0);

  const [itens, setItens] = useState<ItemPedido[]>([]);

  useEffect(() => {
    carregarClientes();
    carregarProdutos();
  }, []);

  async function carregarClientes() {
    const response = await api.get<Cliente[]>("/cliente");
    setClientes(response.data);
  }

  async function carregarProdutos() {
    const response = await api.get<Produto[]>("/produto");
    setProdutos(response.data);
  }

  function adicionarItem() {
    if (!produtoSelecionado) return;

    const produto = produtos.find(p => p.id === produtoSelecionado);
    if (!produto) return;

    const novoItem: ItemPedido = {
      produtoId: produto.id,
      descricao: produto.descricao,
      valor: produto.valor,
      quantidade,
      desconto
    };

    setItens([...itens, novoItem]);

    setQuantidade(1);
    setDesconto(0);
  }

  function calcularTotal() {
    return itens.reduce((total, item) => {
      const subtotal = item.valor * item.quantidade - item.desconto;
      return total + subtotal;
    }, 0);
  }

  async function criarPedido() {
    if (!clienteId || itens.length === 0) {
      alert("Selecione cliente e adicione itens.");
      return;
    }

    await api.post("/pedido", {
      clienteId,
      itens: itens.map(i => ({
        produtoId: i.produtoId,
        quantidade: i.quantidade,
        desconto: i.desconto
      }))
    });

    alert("Pedido criado com sucesso!");

    setItens([]);
  }

  return (
    <div className="container">
      <div className="page-header">
        <h1>Criar Pedidos</h1>
      </div>

      {/* Cliente */}
      <div style={{ display: "flex", gap: "20px", alignItems: "flex-end", marginBottom: "20px" }}>
      
      <div className="form-group" style={{ flex: 1 }}>
      <label>Cliente</label>
      <select
        value={clienteId ?? ""}
        onChange={(e) => setClienteId(Number(e.target.value))}
      >
        <option value="">Selecione um cliente</option>
        {clientes.map(c => (
          <option key={c.id} value={c.id}>
            {c.nome}
          </option>
        ))}
      </select>
      </div>

      <div className="form-group" style={{ flex: 2 }}>
        <label>Produto</label>
        <select
          value={produtoSelecionado ?? ""}
          onChange={(e) => setProdutoSelecionado(Number(e.target.value))}
        >
          <option value="">Selecione um produto</option>
          {produtos.map((p) => (
            <option key={p.id} value={p.id}>
              {p.descricao} - R$ {p.valor.toFixed(2)}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group" style={{ flex: 1 }}>
        <label>Quantidade</label>
        <input
          type="number"
          min="1"
          value={quantidade}
          onChange={(e) => setQuantidade(Number(e.target.value))}
        />
      </div>

      <div className="form-group" style={{ flex: 1 }}>
        <label>Desconto (R$)</label>
        <input
          type="number"
          min="0"
          value={desconto}
          onChange={(e) => setDesconto(Number(e.target.value))}
        />
      </div>
      </div>
      
      <button onClick={adicionarItem}>Adicionar</button>

      <hr />

      <h3>Itens do Pedido</h3>

      <table>
        <thead>
          <tr>
            <th>Produto</th>
            <th>Valor</th>
            <th>Qtd</th>
            <th>Desconto</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {itens.map((item, index) => (
            <tr key={index}>
              <td>{item.descricao}</td>
              <td>R$ {item.valor.toFixed(2)}</td>
              <td>{item.quantidade}</td>
              <td>R$ {item.desconto.toFixed(2)}</td>
              <td>
                R$ {(item.valor * item.quantidade - item.desconto).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Total: R$ {calcularTotal().toFixed(2)}</h3>

      <button onClick={criarPedido}>Finalizar Pedido</button>
    </div>
  );
}