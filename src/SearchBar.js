import React from "react";

const SearchBar = ({ search, setSearch, fetchMovies }) => {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search for movies"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button onClick={() => fetchMovies(search)}>Search</button>
    </div>
  );
};

export default SearchBar;
