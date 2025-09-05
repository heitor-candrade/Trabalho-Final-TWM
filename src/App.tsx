import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { comandasAbertas } from './data';
import type { Comanda } from './data';
import './App.css';

// Importando nossos componentes e páginas
import Navegacao from './components/Navegacao';
import Mesas from './pages/Mesas';
import AdicionarComanda from './pages/AdicionarComanda';

// Tipo para o estado do modal
type ModalStep = 'closed' | 'confirm' | 'reason' | 'closing';

function App() {
  // =================================================================
  // ESTADO CENTRAL DA APLICAÇÃO
  // =================================================================
  const [comandas, setComandas] = useState<Comanda[]>(comandasAbertas);
  const [selectedComandaId, setSelectedComandaId] = useState<number | null>(null);
  const [selectedItemId, setSelectedItemId] = useState<number | null>(null);
  const [modalStep, setModalStep] = useState<ModalStep>('closed');
  const [motivo, setMotivo] = useState('');

  // =================================================================
  // FUNÇÕES DE MANIPULAÇÃO DE ESTADO
  // =================================================================
  const comandaSelecionada: Comanda | null = comandas.find(c => c.id === selectedComandaId) || null;

  const handleComandaSelect = (comandaId: number) => {
    setSelectedComandaId(comandaId);
    setSelectedItemId(null);
  };

  const handleItemSelect = (itemId: number) => {
    setSelectedItemId(prevId => (prevId === itemId ? null : itemId));
  };

  const handleAdicionarComanda = (novaComanda: { id: number; nomeCliente: string; cpfCliente: string }) => {
    if (comandas.some(c => c.id === novaComanda.id)) {
      alert('Erro: Já existe uma comanda com este número.');
      return;
    }
  const comandaParaAdicionar: Comanda = {
    id: novaComanda.id,
    items: [],
    nomeCliente: novaComanda.nomeCliente, // Salva o nome do cliente
    cpfCliente: novaComanda.cpfCliente,   // Salva o CPF
  };
    setComandas(prevComandas => [...prevComandas, comandaParaAdicionar].sort((a, b) => a.id - b.id));
  };

  // Funções do Modal
  const handleOpenDeleteModal = () => selectedItemId && setModalStep('confirm');
  const handleOpenClosingModal = () => selectedComandaId && setModalStep('closing');
  const handleCloseModal = () => setModalStep('closed');
  const handleConfirmDelete = () => setModalStep('reason');
  const handleSubmitReason = () => {
    const novasComandas = comandas.map(c => 
      c.id === selectedComandaId ? { ...c, items: c.items.filter(item => item.id !== selectedItemId) } : c
    );
    setComandas(novasComandas);
    setSelectedItemId(null);
    handleCloseModal();
  };

  // =================================================================
  // RENDERIZAÇÃO
  // =================================================================
  return (
    <div className="app-container">
      <Navegacao />

      <Routes>
        <Route
          path="/"
          element={
            <Mesas
              comandas={comandas}
              comandaSelecionada={comandaSelecionada}
              selectedComandaId={selectedComandaId}
              selectedItemId={selectedItemId}
              modalStep={modalStep}
              motivo={motivo}
              setMotivo={setMotivo}
              handleComandaSelect={handleComandaSelect}
              handleItemSelect={handleItemSelect}
              handleOpenDeleteModal={handleOpenDeleteModal}
              handleOpenClosingModal={handleOpenClosingModal}
              handleCloseModal={handleCloseModal}
              handleConfirmDelete={handleConfirmDelete}
              handleSubmitReason={handleSubmitReason}
            />
          }
        />
        <Route
          path="/adicionar"
          element={
            <AdicionarComanda onAddComanda={handleAdicionarComanda} />
          }
        />
      </Routes>
    </div>
  );
}

export default App;