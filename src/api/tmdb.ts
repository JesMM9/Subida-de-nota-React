import type { Movie, TMDBResponse } from '../types/tmdb';

const BASE_URL = 'https://api.themoviedb.org/3';
const TOKEN = import.meta.env.VITE_TMDB_API_TOKEN;

const fetchFromTMDB = async <T>(endpoint: string): Promise<T> => {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
        method: 'GET',
        headers: {
        accept: 'application/json',
        Authorization: `Bearer ${TOKEN}`,
        },
    });

    if (!response.ok) {
        throw new Error(`Error en la petición: ${response.statusText}`);
    }

    return response.json();
};

export const getPopularMovies = () => 
    fetchFromTMDB<TMDBResponse>('/movie/popular?language=es-ES&page=1');

export const searchMovies = (query: string) => 
    fetchFromTMDB<TMDBResponse>(`/search/movie?query=${encodeURIComponent(query)}&language=es-ES&page=1`);

export const getMovieDetails = (id: string) => 
    fetchFromTMDB<Movie>(`/movie/${id}?language=es-ES`);
