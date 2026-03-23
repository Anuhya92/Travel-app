import styles from "./Places.module.css";
import { data } from "../../data/data";
import { getImageURL } from "../../utils/image";

const Places = ({ setPage }) => {
  return (
    <div className={styles.container}>
      <h1>Travel Places in India</h1>

      <div className={styles.grid}>
        {data.places.map((place, index) => (
          <div key={index} className={styles.card}>
            <img src={getImageURL(place.image)} alt={place.name} />
            <h3>{place.name}</h3>
            <p>{place.description}</p>
          </div>
        ))}
      </div>

      <button onClick={() => setPage("home")}>Back Home</button>
    </div>
  );
}

export default Places;