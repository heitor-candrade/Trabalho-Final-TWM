import type { Comanda } from '../data';
import styles from './RelatorioConta.module.css';

// Interface para o formato do item depois de agregado
interface ItemAgregado {
  id: number;
  nome: string;
  quantidade: number;
  precoUnitario: number;
  subtotal: number;
}

interface RelatorioProps {
  comanda: Comanda | null;
}

const RelatorioConta: React.FC<RelatorioProps> = ({ comanda }) => {
  if (!comanda) {
    return <p>Comanda não encontrada.</p>;
  }

  // --- Lógica de Agregação de Itens ---
  const itensAgregados = comanda.items.reduce((acc, item) => {
    // Verifica se o item (pelo id) já existe no acumulador
    const itemExistente = acc.get(item.id);

    if (itemExistente) {
      // Se existe, atualiza a quantidade e o subtotal
      itemExistente.quantidade += item.quantidade;
      itemExistente.subtotal += item.precoUnitario * item.quantidade;
    } else {
      // Se não existe, adiciona um novo item agregado ao Map
      acc.set(item.id, {
        id: item.id,
        nome: item.nome,
        quantidade: item.quantidade,
        precoUnitario: item.precoUnitario,
        subtotal: item.precoUnitario * item.quantidade,
      });
    }
    return acc;
  }, new Map<number, ItemAgregado>());

  // Calcula o total geral da conta
  const totalGeral = comanda.items.reduce((total, item) => {
    return total + item.precoUnitario * item.quantidade;
  }, 0);
  
  // Converte o Map para um Array para poder usar o .map() no JSX
  const listaItens = Array.from(itensAgregados.values());

  return (
    <div className={styles.relatorioContainer}>
      <table className={styles.relatorioTable}>
        <thead>
          <tr>
            <th>Item</th>
            <th>Qtd.</th>
            <th>Preço Unit.</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          {listaItens.map((item) => (
            <tr key={item.id}>
              <td>{item.nome}</td>
              <td>{item.quantidade}</td>
              <td>R$ {item.precoUnitario.toFixed(2)}</td>
              <td>R$ {item.subtotal.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className={styles.totalGeral}>
        <strong>Total Geral: R$ {totalGeral.toFixed(2)}</strong>
      </div>
    </div>
  );
};

export default RelatorioConta;