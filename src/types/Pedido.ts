export interface ItemPedido {
  produtoId: number;
  quantidade: number;
  desconto: number;
}

export interface PedidoRequest {
  clienteId: number;
  itens: ItemPedido[];
}