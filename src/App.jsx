import { useState } from "react";
import axios from "axios";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";

const API_KEY = "192b08c"; // 🔴 replace this

function App() {
  const [movies, setMovies] = useState([]);

  const searchMovies = async (query) => {
    try {
      const response = await axios.get(
        `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`
      );

      setMovies(response.data.Search || []);
    } catch (error) {
      console.log("Error fetching movies:", error);
    }
  };

  return (
    <div>
      <h1>🎬 Movie Finder</h1>

      <SearchBar onSearch={searchMovies} />

      <MovieList movies={movies} />
    </div>
  );
}

export default App;