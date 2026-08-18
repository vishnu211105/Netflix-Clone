import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import TVShows from "../pages/TVShows";
import Movies from "../pages/Movies";
import NewPopular from "../pages/NewPopular";
import MyList from "../pages/MyList";
import MovieDetails from "../pages/MovieDetails";
import Login from "../pages/Login";

function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/tv-shows" element={<TVShows />} />
                <Route path="/movies" element={<Movies />} />
                <Route path="/new-popular" element={<NewPopular />} />
                <Route path="/my-list" element={<MyList />} />
                <Route path="/login" element={<Login/>}/>
                
                <Route path="/movie/:movieId" element={<MovieDetails />} />
            </Routes>
        </BrowserRouter>
    );
}

export default Router;