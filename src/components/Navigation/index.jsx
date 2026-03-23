import styles from "./navigation.module.css";

function Navigation({ setPage }) {
  return (
    <nav className={styles.nav}>
      <button onClick={() => setPage("home")}>Home</button>
      <button onClick={() => setPage("places")}>Places</button>
      <button onClick={() => setPage("food")}>Food</button>
    </nav>
  );
}

export default Navigation;