const API_KEY = import.meta.env.VITE_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3"
//to get popular movies
export const getPopularMovies = async () => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}`); //these are the endpoints
    const data = await response.json();
    return data.results
}

//to search  for movies
export const searchMovies = async (query) => {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&query=${encodeURIComponent(query)}`);
    const data = await response.json();
    return data.results
}

//using the database we can perform different functions like we can search for movies and also display today's popular movie.

//async is used because this operation is gonna take a minute to fetch the data so we are gonna await the components before we this function is run


//fetch is a function you can use to send a network request.