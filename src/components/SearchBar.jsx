function SearchBar() {
    return (
        <div className="search-bar">
            <input type="text" placeholder="Search" />
            <button>
                <FaSearch />
            </button>
        </div>
    );
}

export default SearchBar;