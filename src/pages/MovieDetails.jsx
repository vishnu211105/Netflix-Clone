import { Link, useParams } from "react-router-dom";
import { trendingMovies, popularMovies, topRatedMovies } from "../data/movie";

function MovieDetails() {
    const { movieId } = useParams();
    const allMovies = [...trendingMovies, ...popularMovies, ...topRatedMovies];
    const movie = allMovies.find((item) => String(item.id) === String(movieId));


    return (
        <div>
            <Link to="/" style={{ color: "white",backgroundColor:"darkred", margin:"20px", border:"2px solid #000000",
                gap:"20px",marginTop:"20px"}}>
                ← Back to Home
            </Link>

            <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", alignItems: "center", margin:"20px"}}>
                <img
                    src={movie.image}
                    alt={movie.title}
                    style={{ width: "200px",height:"250px", borderRadius: "12px" }}
                />

                <div>
                    <h1>{movie.title}</h1>
                    <p>⭐ Rating: {movie.rating}</p>
                    <p>Discription:{movie. description}</p>
                    
                </div>
            </div>
            <div className="add">
                <button> ❤️Add Favourites</button>
            </div>
        </div>
    );
}

export default MovieDetails;