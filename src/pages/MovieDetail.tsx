import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { getMovieDetails } from '../api/tmdb';

export default function MovieDetail() {
    const { id } = useParams<{ id: string }>();

    const { data: movie, isLoading, isError, error } = useQuery({
        queryKey: ['movie', id],
        queryFn: () => getMovieDetails(id!),
        enabled: !!id,
    });

    if (isLoading) return <p>Cargando detalles de la película...</p>;
    if (isError || !movie) return <p>Error al cargar la película: {(error as Error)?.message}</p>;

    const backdropUrl = movie.backdrop_path 
        ? `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`
        : '';

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <Link to={-1 as any} style={{ color: '#aaa', textDecoration: 'none' }}>← Volver</Link>
        
        {backdropUrl && (
        <div style={{ 
            width: '100%',
            height: '400px', 
            backgroundImage: "url('" + backdropUrl + "')", 
            backgroundSize: 'cover', 
            backgroundPosition: 'center', 
            borderRadius: '12px',
            marginBottom: '2rem'
        }} />
)}

        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            <img 
            src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://placeholder.com'} 
            alt={movie.title} 
            style={{ borderRadius: '8px', alignSelf: 'flex-start' }} 
            />
            <div style={{ flex: 1, minWidth: '300px' }}>
            <h1 style={{ margin: '0 0 1rem 0', lineHeight: '1.2', fontSize: '2.5rem' }}>{movie.title}</h1>
            <p style={{ color: '#E50914', fontWeight: 'bold' }}>⭐ {movie.vote_average.toFixed(1)} / 10</p>
            <p><strong>Fecha de estreno:</strong> {movie.release_date}</p>
            {movie.runtime && <p><strong>Duración:</strong> {movie.runtime} minutos</p>}
            <p><strong>Géneros:</strong> {movie.genres?.map(g => g.name).join(', ')}</p>
            <h3 style={{ marginTop: '1.5rem' }}>Sinopsis</h3>
            <p style={{ lineHeight: '1.6', color: '#ddd' }}>{movie.overview || 'No hay sinopsis disponible en español.'}</p>
            </div>
        </div>
        </div>
    );
}
