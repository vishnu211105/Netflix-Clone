// import { useState } from "react";
// import MovieCard from "../components/MovieCard";

// import { trendingMovies, popularMovies, topRatedMovies } from "../data/movie";
// import "../components/Navbar.css"; 

// function Search() {
//     const [searchTerm, setSearchTerm] = useState("");

//     const filteredMovies = [...trendingMovies, ...popularMovies, ...topRatedMovies].filter((movie) =>
//         movie.title.toLowerCase().includes(searchTerm.toLowerCase())
//     );

//     return (
//         <div className="search-page">
//             <input
//                 type="text"
//                 placeholder="Search for a movie..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//             />

//             <div className="search-results">
//                 {filteredMovies.length > 0 ? (
//                     filteredMovies.map((movie) => (
//                         <MovieCard key={movie.id} movie={movie} />
//                     ))
//                 ) : (
//                     <p>No movies found</p>
//                 )}
//             </div>
//         </div>
//     );
// }

// export default Search;
