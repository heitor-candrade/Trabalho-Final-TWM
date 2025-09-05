// src/pages/Mesas.tsx
import ComandaGrid from '../components/ComandaGrid';
import PedidoDetalhes from '../components/PedidoDetalhes';
import ActionButtons from '../components/ActionButtons';
import Modal from '../components/Modal';
import RelatorioConta from '../components/RelatorioConta';
import type { Comanda } from '../data';

// A tela de Mesas recebe o estado e as funções que precisa via props
interface MesasProps {
  comandas: Comanda[];
  comandaSelecionada: Comanda | null;
  selectedComandaId: number | null;
  selectedItemId: number | null;
  modalStep: string;
  motivo: string;
  setMotivo: (motivo: string) => void;
  handleComandaSelect: (id: number) => void;
  handleItemSelect: (id: number) => void;
  handleOpenDeleteModal: () => void;
  handleOpenClosingModal: () => void;
  handleCloseModal: () => void;
  handleConfirmDelete: () => void;
  handleSubmitReason: () => void;
}

const Mesas: React.FC<MesasProps> = (props) => {
  const getModalTitle = () => {
    switch (props.modalStep) {
      case 'confirm': return 'Atenção';
      case 'reason': return 'Motivo da Exclusão';
      case 'closing': return `Fechamento da Comanda ${props.selectedComandaId}`;
      default: return '';
    }
  };

  return (
    <main className="main-content">
      <div className="left-panel">
        <ComandaGrid
          comandas={props.comandas}
          onComandaClick={props.handleComandaSelect}
          selectedComandaId={props.selectedComandaId}
        />
      </div>
      <div className="right-panel">
        <PedidoDetalhes
          comanda={props.comandaSelecionada}
          selectedItemId={props.selectedItemId}
          onItemSelect={props.handleItemSelect}
        />
        <ActionButtons
          onDeleteClick={props.handleOpenDeleteModal}
          onCloseClick={props.handleOpenClosingModal}
          isDeleteDisabled={!props.selectedItemId}
          isCloseDisabled={!props.selectedComandaId}
        />
      </div>

      <Modal show={props.modalStep !== 'closed'} title={getModalTitle()} onClose={props.handleCloseModal}>
        {props.modalStep === 'confirm' && (
           <div className="modal-actions">
            <p>Tem certeza dessa ação?</p>
            <button className="btn btn-secondary" onClick={props.handleCloseModal}>Não</button>
            <button className="btn btn-danger" onClick={props.handleConfirmDelete}>Sim</button>
          </div>
        )}
        {props.modalStep === 'reason' && (
          <div className="modal-reason">
            <label htmlFor="motivo">Motivo:</label>
            <textarea id="motivo" rows={3} value={props.motivo} onChange={(e) => props.setMotivo(e.target.value)}></textarea>
            <button className="btn btn-primary" onClick={props.handleSubmitReason}>Ok</button>
          </div>
        )}
        {props.modalStep === 'closing' && <RelatorioConta comanda={props.comandaSelecionada} />}
      </Modal>
    </main>
  );
};

export default Mesas;