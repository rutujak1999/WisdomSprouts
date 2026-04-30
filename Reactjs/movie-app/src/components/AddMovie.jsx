import { useState } from "react";

function AddMovie() {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [rating, setRating] = useState("");

  const handleSubmit = () => {
    const newMovie = {
      id: Math.random(),
      name,
      description: desc,
      rating,
    };

    const oldMovies = JSON.parse(localStorage.getItem("movies")) || [];
    const updated = [...oldMovies, newMovie];

    localStorage.setItem("movies", JSON.stringify(updated));

    alert("Movie Added!");
  };

  return (
    <div>
      <h2>Add Movie</h2>
      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Description" onChange={(e) => setDesc(e.target.value)} />
      <input placeholder="Rating" onChange={(e) => setRating(e.target.value)} />
      <button onClick={handleSubmit}>Add</button>
    </div>
  );
}

export default AddMovie;