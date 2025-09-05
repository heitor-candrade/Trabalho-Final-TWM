// src/data.ts

// Define o tipo para um item individual do pedido
export interface ItemPedido {
  id: number;
  nome: string;
  quantidade: number;
  precoUnitario: number;
}

// Define o tipo para uma comanda
export interface Comanda {
  id: number;
  items: ItemPedido[];
  nomeCliente?: string; // O '?' indica que a propriedade é opcional
  cpfCliente?: string;  // Nossas comandas iniciais não têm, mas as novas terão
}

// Nossos dados de exemplo
export const comandasAbertas: Comanda[] = [
  {
    id: 101,
    items: [
      { id: 1, nome: 'Coca-Cola 350ml', quantidade: 2, precoUnitario: 5.50 },
      { id: 2, nome: 'X-Burger', quantidade: 1, precoUnitario: 22.00 },
    ],
  },
  {
    id: 102,
    items: [
      { id: 3, nome: 'Suco de Laranja 500ml', quantidade: 1, precoUnitario: 9.00 },
    ],
  },
  { id: 103, items: [] }, // Comanda aberta sem itens
  {
    id: 104,
    items: [
      { id: 4, nome: 'Porção de Fritas M', quantidade: 1, precoUnitario: 18.00 },
      { id: 1, nome: 'Coca-Cola 350ml', quantidade: 4, precoUnitario: 5.50 },
      { id: 5, nome: 'Água com gás', quantidade: 1, precoUnitario: 4.00 },
    ],
  },
  // Adicione mais 30+ comandas para preencher a tela
  ...Array.from({ length: 36 }, (_, i) => ({
    id: 105 + i,
    items: i % 5 === 0 ? [{ id: 1, nome: 'Produto Exemplo', quantidade: 1, precoUnitario: 10.00 }] : [],
  }))
];