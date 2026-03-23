import styles from "./food.module.css";
import { data } from "../../data/data";
import { getImageURL } from "../../utils/image";

const Food = ({ setPage }) => {
  return (
    <div className={styles.container}>
      <h1>Famous Indian Food</h1>

      <div className={styles.grid}>
        {data.foods.map((food, index) => (
          <div key={index} className={styles.card}>
            <img src={getImageURL(food.image)} alt={food.name} />
            
            <h3>{food.name}</h3>
            <p>{food.description}</p>
          </div>
        ))}
      </div>

      <button onClick={() => setPage("home")}>Back Home</button>
    </div>
  );
}

export default Food;