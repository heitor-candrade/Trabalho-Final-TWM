import styles from './ActionButtons.module.css';

interface ActionButtonsProps {
  onDeleteClick: () => void;
  onCloseClick: () => void; // NOVO: Prop para o clique no botão de fechar
  isDeleteDisabled: boolean;
  isCloseDisabled: boolean; // NOVO: Prop para desabilitar o botão de fechar
}

const ActionButtons: React.FC<ActionButtonsProps> = ({
  onDeleteClick,
  onCloseClick,
  isDeleteDisabled,
  isCloseDisabled,
}) => {
  return (
    <div className={styles.actionsContainer}>
      <button
        className={`${styles.actionButton} ${styles.red}`}
        onClick={onDeleteClick}
        disabled={isDeleteDisabled}
      ></button>
      <button
        className={`${styles.actionButton} ${styles.yellow}`}
        onClick={onCloseClick}      // Adiciona o evento de clique
        disabled={isCloseDisabled} // Adiciona o estado de desabilitado
      ></button>
      <button className={`${styles.actionButton} ${styles.green}`}></button>
    </div>
  );
};

export default ActionButtons;