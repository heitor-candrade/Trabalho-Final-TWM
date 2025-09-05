import React from 'react';
import styles from './Modal.module.css';

interface ModalProps {
  show: boolean; // Controla se o modal está visível
  title: string;
  children: React.ReactNode; // Conteúdo do modal
  onClose?: () => void; // Função para fechar (opcional, para clicar fora)
}

const Modal: React.FC<ModalProps> = ({ show, title, children, onClose }) => {
  if (!show) {
    return null;
  }

  return (
    // O backdrop é o fundo escurecido
    <div className={styles.backdrop} onClick={onClose}>
      {/* Impede que o clique dentro do modal feche ele */}
      <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.modalTitle}>{title}</h2>
        {children}
      </div>
    </div>
  );
};

export default Modal;