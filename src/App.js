import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import SearchBar from "./SearchBar";
import MovieList from "./MovieList";
import MovieDetails from "./MovieDetails";
import "./App.css";

const App = () => {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  const API_URL = "https://www.omdbapi.com/?apikey=771b39e5";

  const fetchMovies = async (title) => {
    try {
      const response = await fetch(`${API_URL}&s=${title}`);
      const data = await response.json();
      setMovies(data.Search || []);
    } catch (error) {
      console.error("Error fetching movies:", error);
    }
  };

  useEffect(() => {
    fetchMovies(""); 
  }, []);

  useEffect(() => {
    if (search) {
      fetchMovies(search);
    }
  }, [search]);

  return (
    <div className="app">
      <h1>🎬 Movie Search App</h1>

      <Routes>
        <Route
          path="/"
          element={
            <>
              <SearchBar search={search} setSearch={setSearch} fetchMovies={fetchMovies} />
              <MovieList movies={movies} />
            </>
          }
        />
        <Route path="/movie/:id" element={<MovieDetails />} />
      </Routes>
    </div>
  );
};

export default App;
