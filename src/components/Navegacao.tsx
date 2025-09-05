import { NavLink } from 'react-router-dom';
import styles from './Navegacao.module.css';

const Navegacao = () => {
  return (
    <nav className={styles.nav}>
      <NavLink to="/" className={({ isActive }) => isActive ? `${styles.tab} ${styles.active}` : styles.tab}>
        Mesas
      </NavLink>
      <NavLink to="/adicionar" className={({ isActive }) => isActive ? `${styles.tab} ${styles.active}` : styles.tab}>
        Adicionar Comanda
      </NavLink>
    </nav>
  );
};

export default Navegacao;