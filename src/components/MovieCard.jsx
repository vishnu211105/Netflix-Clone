import "./MovieCard.css";
import { Link } from "react-router-dom";

function MovieCard({ movie }) {
    return (
      <Link to={`/movie/${movie.id}`} className="movie-card" >
        <img src={movie.image} alt={movie.title} />
        <h3>{movie.title}</h3>
        <p>⭐ {movie.rating}</p>
       
      </Link>
    );
}

export default MovieCard;



  




    
        




        