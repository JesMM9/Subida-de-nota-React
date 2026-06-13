import { useQuery } from '@tanstack/react-query';
import { getPopularMovies } from '../api/tmdb';
import MovieCard from '../components/MovieCard';

export default function Home() {
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['movies', 'popular'],
        queryFn: getPopularMovies,
    });

    if (isLoading) return <p>Cargando películas populares...</p>;
    if (isError) return <p>Error al cargar películas: {(error as Error).message}</p>;

    return (
        <div>
        <h2 style={{ marginBottom: '1.5rem' }}>Películas Populares</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
            {data?.results.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
        </div>
    );
}
