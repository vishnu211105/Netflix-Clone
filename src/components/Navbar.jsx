import "./Navbar.css";
import { FaSearch, FaBell } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState } from "react";
import { trendingMovies, popularMovies, topRatedMovies } from "../data/movie";

function Navbar() {
    const [searchTerm, setSearchTerm] = useState("");

    const allMovies = [...trendingMovies, ...popularMovies, ...topRatedMovies];

    const filteredMovies = searchTerm
        ? allMovies.filter((movie) =>
              movie.title.toLowerCase().includes(searchTerm.toLowerCase())
          )
        : [];

    const handleResultClick = () => {
        setSearchTerm("");
    };

    return (
        <nav className="navbar">
            <div className="navbarleft">
                <h1 className="logo">Netflix</h1>
                <ul className="nav-links">
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/tv-shows">TV Shows</Link></li>
                    <li><Link to="/movies">Movies</Link></li>
                    <li><Link to="/new-popular">New & Popular</Link></li>
                    <li><Link to="/my-list">My List</Link></li>
                    <li><Link to="/login">Login</Link></li>
                    
                </ul>
            </div>

            <div className="navbarright">
                <div className="search-container">
                    <div className="search-box">
                        <FaSearch className="icon" />
                        <input
                            type="text"
                            placeholder="Search"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    {searchTerm && filteredMovies.length > 0 && (
                        <div className="search-overlay">
                            {filteredMovies.slice(0, 6).map((movie) => (
                                <Link
                                    key={movie.id}
                                    to={`/movie/${movie.id}`}
                                    className="search-result-item"
                                    onClick={handleResultClick}
                                >
                                    {movie.title}
                                </Link>
                            ))}
                        </div>
                    )}
                </div>

                <FaBell className="icon" />
            </div>
        </nav>
    );
}

export default Navbar;