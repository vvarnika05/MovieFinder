import MovieCard from "../components/MovieCard"
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../services/api"
import "../css/Home.css"

function Homepage() {
    const [searchQuery, setSearchQuery] = useState("");//default value
    const [movies, setMovies] = useState([])
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    // const movies = [
    //     { id: 1, title: "John Wick", release_date: "2020" },
    //     { id: 2, title: "The Matrix", release_date: "1999" },
    //     { id: 3, title: "Inception", release_date: "2010" },

    // ]

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            }
            catch (err) {
                console.log(err)
                setError("Failed to load popular movies. Please try again later.");
            }
            finally {
                setLoading(false);
            }
        }
        loadPopularMovies();
    }, [])




    //since we stored the string in searchQuery using useState we can use this in the function below
    const handleSearch = async (e) => {
        e.preventDefault(); //prevents the default behavior of the form which is to refresh the page
        if (!searchQuery.trim()) return;
        if (loading) return;

        setLoading(true);

        try {
            const searchResults = await searchMovies(searchQuery);
            setMovies(searchResults);
            setError(null);
        } catch (err) {
            console.log(err);
            setError("Failed to search for movies. Please try again later.");
        } finally {
            setLoading(false);
        }
    }
    return (

        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input type="text"
                    placeholder="Search for movies..."
                    className="search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit" className="search-button">Submit</button>
            </form>

            {error && <div className="error-message">{error}</div>}
            {loading ? (
                <div className="loading"> Loading... </div>
            ) : (
                <div className="movies-grid">
                    {movies.map(movie =>
                        movie.title.toLowerCase().startsWith(searchQuery) && (
                            <MovieCard movie={movie} key={movie.id} />
                        )
                    )}
                </div>
            )
            }

        </div>
    )
}
export default Homepage;
//{movies.map(movie)} what comes after the arrow is the component that should be returned for every movie


//state is something when it is updated the component will change and re-render itself to show the new state.


//useEffect allows you to add side effects to your functions or to your components and define when they should run.

//useEffect is written as a function that takes a function along with a dependency array as arguments. The function will run whenever the component is rendered and the dependencies in the array change. If the dependency array is empty, the function will only run once when the component is first mounted.