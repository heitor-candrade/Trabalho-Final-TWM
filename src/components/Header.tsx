import styles from './Header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.inputGroup}>
        <label htmlFor="idAtendente">id do atendente</label>
        <input id="idAtendente" type="text" />
      </div>
      <div className={styles.inputGroup}>
        <label htmlFor="senha">senha</label>
        <input id="senha" type="password" />
      </div>
      <div className={styles.inputGroup}>
        <label htmlFor="comanda">comanda</label>
        <input id="comanda" type="text" />
      </div>
    </header>
  );
};

export default Header;