import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import MovieRow from "../components/MovieRow";
import { trendingMovies, popularMovies, topRatedMovies } from "../data/movie";

function Home() {
    return (
        <>
            <Navbar />


            <main className="page-content">
                <Hero />
                <MovieRow title="Trending Now" movies={trendingMovies} />
                <MovieRow title="Popular on Netflix" movies={popularMovies} />
                <MovieRow title="Top Rated" movies={topRatedMovies} />
                <Footer />
            </main>
        </>
    );
}

export default Home;