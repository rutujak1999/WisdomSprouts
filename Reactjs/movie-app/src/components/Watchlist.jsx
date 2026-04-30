import { useEffect, useState } from "react";

function Watchlist() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("movies")) || [];
    setMovies(data);
  }, []);

  return (
    <div>
      <h2>Watchlist</h2>
      {movies.map((m) => (
        <div key={m.id}>
          <h4>{m.name}</h4>
        </div>
      ))}
    </div>
  );
}

export default Watchlist;