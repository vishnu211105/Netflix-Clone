import MovieCard from "./MovieCard";
import "./MovieRow.css";
import { useRef } from "react";


function MovieRow({ title, movies}) {

    const rowRef = useRef(null);

    const scrollLeft = () => {rowRef.current.scrollBy({left: -400,behavior: "smooth"});
}

    const scrollRight = () => {rowRef.current.scrollBy({left: 400,behavior: "smooth" });
}
        

    return (
        <>
            <section className="movie-row">
                <h2>{title}</h2>
                <div className="row-button">
                    <button className="scroll-button" onClick={scrollLeft}>{"<"}</button>
                    <button className="scroll-button" onClick={scrollRight}>{">"}</button>
                </div>
                <div className="movie-row-cards" ref={rowRef}>
                    {movies.map((movie) => (
                        <MovieCard key={movie.id} movie={movie} />
                    ))}
                </div>
            </section>
        </>

        

    )}
    export default MovieRow;