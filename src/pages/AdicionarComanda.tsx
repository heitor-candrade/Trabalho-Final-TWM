// src/pages/AdicionarComanda.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './AdicionarComanda.module.css';

interface AdicionarComandaProps {
  onAddComanda: (novaComanda: { id: number; nomeCliente: string; cpfCliente: string }) => void;
}

const AdicionarComanda: React.FC<AdicionarComandaProps> = ({ onAddComanda }) => {
  const [numero, setNumero] = useState('');
  const [nome, setNome] = useState('');
  const [cpf, setCpf] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!numero || !nome) {
      alert('Número da comanda e nome do cliente são obrigatórios.');
      return;
    }
    onAddComanda({
      id: parseInt(numero, 10),
      nomeCliente: nome,
      cpfCliente: cpf,
    });
    alert('Comanda adicionada com sucesso!');
    navigate('/'); // Navega de volta para a tela de mesas
  };

  return (
    <div className={styles.container}>
      <h2>Adicionar Nova Comanda</h2>
      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.formGroup}>
          <label htmlFor="numero">Número da Comanda</label>
          <input id="numero" type="number" value={numero} onChange={(e) => setNumero(e.target.value)} required />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="nome">Nome do Cliente</label>
          <input id="nome" type="text" value={nome} onChange={(e) => setNome(e.target.value)} required />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="cpf">CPF do Cliente (Opcional)</label>
          <input id="cpf" type="text" value={cpf} onChange={(e) => setCpf(e.target.value)} />
        </div>
        <button type="submit" className={styles.submitButton}>Adicionar</button>
      </form>
    </div>
  );
};

export default AdicionarComanda;