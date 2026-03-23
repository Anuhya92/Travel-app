import { useState } from "react";
import Home from "./components/Home";
import Places from "./components/Places";
import Food from "./components/Food";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer"

function App() {
  const [page, setPage] = useState("home");

  
  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  const pages = {
    home: <Home setPage={handlePageChange} />,
    places: <Places setPage={handlePageChange} />,
    food: <Food setPage={handlePageChange} />,
  };

  return (
    <div>
      <Navigation setPage={handlePageChange} currentPage={page} />

      <div key={page} >
        {pages[page]}
      </div>
      <Footer setPage={handlePageChange} />
    </div>
    
  );
}

export default App;