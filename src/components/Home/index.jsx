import styles from "./Home.module.css";

const Home = ({ setPage }) => {
  return (
    <div className={styles.homePage}>
      <h1>Welcome to India</h1>
      <p>Explore Food and Famous Tourist Places!</p>


      <div className={styles.buttons}>
        <button onClick={() => setPage("places")}>
          Explore Places
        </button>

        <button onClick={() => setPage("food")}>
          Explore Food
        </button>
      </div>
    </div>
  );
};

export default Home;