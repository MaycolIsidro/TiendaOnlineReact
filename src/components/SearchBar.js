function SearchBar({
    searchTerm,
    setSearchTerm
}) {

    return (
        <input
            type="text"
            placeholder="Buscar producto..."
            value={searchTerm}
            onChange={(e) =>
                setSearchTerm(e.target.value)
            }
            className="search-input"
        />
    );
}

export default SearchBar;