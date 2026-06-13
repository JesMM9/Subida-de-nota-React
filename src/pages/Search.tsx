import { useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import MovieCard from '../components/MovieCard';
import { searchMovies } from '../api/tmdb';

export default function Search() {
    const [searchParams] = useSearchParams();
    const query = searchParams.get('q') || '';

    const { data, isLoading, isError, error } = useQuery({
        queryKey: ['movies', 'search', query],
        queryFn: () => searchMovies(query),
        enabled: query.length >= 3,
    });

    if (!query) return <p>Escribe algo en el buscador...</p>;
    if (isLoading) return <p>Buscando "{query}"...</p>;
    if (isError) return <p>Error: {(error as Error).message}</p>;

    return (
        <div>
        <h2 style={{ marginBottom: '1.5rem' }}>Resultados para: "{query}"</h2>
        {data?.results.length === 0 ? (
            <p>No se encontraron películas.</p>
        ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
            {data?.results.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
            </div>
        )}
        </div>
    );
}
