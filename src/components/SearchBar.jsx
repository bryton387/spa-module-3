function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-box">
      <label className="sr-only" htmlFor="search-projects">
        Search projects
      </label>
      <input
        id="search-projects"
        type="search"
        placeholder="Search Projects"
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  );
}

export default SearchBar;
