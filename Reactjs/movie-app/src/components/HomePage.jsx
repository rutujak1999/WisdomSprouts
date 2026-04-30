import { useEffect, useState } from "react";
import { movies } from "../data";

function HomePage() {
  const [movieList, setMovieList] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("movies"));
    if (stored) {
      setMovieList(stored);
    } else {
      setMovieList(movies);
      localStorage.setItem("movies", JSON.stringify(movies));
    }
  }, []);

  return (
    <div>
      <h2>Movies</h2>
      {movieList.map((m) => (
        <div key={m.id}>
          <h4>{m.name}</h4>
          <p>{m.description}</p>
          <p>Rating: {m.rating}</p>
        </div>
      ))}
    </div>
  );
}

export default HomePage;