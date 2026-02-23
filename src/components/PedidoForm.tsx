import { useEffect, useState } from "react";
import { api } from "../services/api";

interface Cliente {
  id: number;
  nome: string;
}

interface Produto {
  id: number;
  descricao: string;
  valor: number;
}

interface ItemPedido {
  produtoId: number;
  quantidade: number;
  desconto: number;
}

const PedidoForm = () => {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [produtos, setProdutos] = useState<Produto[]>([]);
  const [clienteId, setClienteId] = useState<number>();
  const [itens, setItens] = useState<ItemPedido[]>([]);

  const [produtoSelecionado, setProdutoSelecionado] = useState<number>();
  const [quantidade, setQuantidade] = useState(1);
  const [desconto, setDesconto] = useState(0);

  useEffect(() => {
    api.get("/clientes").then(res => setClientes(res.data));
    api.get("/produtos").then(res => setProdutos(res.data));
  }, []);

  const adicionarItem = () => {
    if (!produtoSelecionado) return;

    setItens([
      ...itens,
      { produtoId: produtoSelecionado, quantidade, desconto }
    ]);

    setQuantidade(1);
    setDesconto(0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await api.post("/pedidos", {
      clienteId,
      itens
    });

    alert("Pedido criado com sucesso!");
    setItens([]);
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Novo Pedido</h3>

      <select onChange={(e) => setClienteId(Number(e.target.value))} required>
        <option value="">Selecione o Cliente</option>
        {clientes.map(c => (
          <option key={c.id} value={c.id}>{c.nome}</option>
        ))}
      </select>

      <hr />

      <select onChange={(e) => setProdutoSelecionado(Number(e.target.value))}>
        <option value="">Selecione o Produto</option>
        {produtos.map(p => (
          <option key={p.id} value={p.id}>{p.descricao}</option>
        ))}
      </select>

      <input
        type="number"
        placeholder="Quantidade"
        value={quantidade}
        onChange={(e) => setQuantidade(Number(e.target.value))}
      />

      <input
        type="number"
        placeholder="Desconto"
        value={desconto}
        onChange={(e) => setDesconto(Number(e.target.value))}
      />

      <button type="button" onClick={adicionarItem}>
        Adicionar Item
      </button>

      <hr />

      <ul>
        {itens.map((item, index) => (
          <li key={index}>
            Produto: {item.produtoId} | Qtd: {item.quantidade} | Desc: {item.desconto}
          </li>
        ))}
      </ul>

      <button type="submit">Salvar Pedido</button>
    </form>
  );
};

export default PedidoForm;