import type { Comanda } from '../data';
import styles from './ComandaGrid.module.css';

interface ComandaGridProps {
  comandas: Comanda[];
  onComandaClick: (comandaId: number) => void; // Função que será chamada no clique
  selectedComandaId: number | null;
}

const ComandaGrid: React.FC<ComandaGridProps> = ({ comandas, onComandaClick, selectedComandaId }) => {
  return (
    <div className={styles.gridContainer}>
      {comandas.map((comanda) => (
        <button
          key={comanda.id}
          className={`${styles.comandaButton} ${comanda.id === selectedComandaId ? styles.selected : ''}`}
          onClick={() => onComandaClick(comanda.id)}
        >
          {comanda.id}
        </button>
      ))}
    </div>
  );
};

export default ComandaGrid;