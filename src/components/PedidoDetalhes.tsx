// Adicione ItemPedido à importação
import type { Comanda } from '../data';
import styles from './PedidoDetalhes.module.css';

interface PedidoDetalhesProps {
  comanda: Comanda | null;
  selectedItemId: number | null; // NOVO: recebe o item selecionado
  onItemSelect: (itemId: number) => void; // NOVO: função para selecionar
}

const PedidoDetalhes: React.FC<PedidoDetalhesProps> = ({ comanda, selectedItemId, onItemSelect }) => {
  // ... (o `if (!comanda)` continua o mesmo)
  if (!comanda) {
    return (
      <div className={styles.detalhesContainer}>
        <p className={styles.placeholder}>Selecione uma comanda para ver os detalhes.</p>
      </div>
    );
  }
  
  const total = comanda.items.reduce((acc, item) => acc + (item.precoUnitario * item.quantidade), 0);

  return (
    <div className={styles.detalhesContainer}>
      <h3>
        COMANDA {comanda.id}
        {comanda.nomeCliente && (
          <span className={styles.clienteNome}> - {comanda.nomeCliente}</span>
        )}
      </h3>
      {comanda.items.length === 0 ? (
        <p>Nenhum item consumido.</p>
      ) : (
        <>
          <ul className={styles.itemList}>
            {comanda.items.map((item) => (
              <li
                key={item.id}
                // Aplica a classe 'selected' se o item estiver selecionado
                className={item.id === selectedItemId ? styles.selected : ''}
                // Chama a função de selecionar ao clicar
                onClick={() => onItemSelect(item.id)}
              >
                <span>{item.quantidade}x {item.nome}</span>
                <span>R$ {(item.precoUnitario * item.quantidade).toFixed(2)}</span>
              </li>
            ))}
          </ul>
          <div className={styles.total}>
            <strong>Total: R$ {total.toFixed(2)}</strong>
          </div>
        </>
      )}
    </div>
  );
};

export default PedidoDetalhes;