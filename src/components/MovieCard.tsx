import { Link } from 'react-router-dom';
import type { Movie } from '../types/tmdb';

interface MovieCardProps {
    movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {
    const imageUrl = movie.poster_path
        ? 'https://image.tmdb.org/t/p/w500' + movie.poster_path
        : 'placeholder.com';

    return (
        <div style={{ backgroundColor: '#2f2f2f', borderRadius: '8px', overflow: 'hidden', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <img src={imageUrl} alt={movie.title} style={{ width: '100%', height: 'auto', display: 'block' }} />
        <div style={{ padding: '1rem' }}>
            <h3 style={{ margin: '0 0 0.5rem 0', fontSize: '1.1rem' }}>{movie.title}</h3>
            <p style={{ fontSize: '0.9rem', color: '#aaa', margin: '0 0 1rem 0' }}>⭐ {movie.vote_average.toFixed(1)}</p>
            <Link to={`/movie/${movie.id}`} style={{ display: 'inline-block', padding: '0.5rem 1rem', backgroundColor: '#E50914', color: '#fff', textDecoration: 'none', borderRadius: '4px', textAlign: 'center', width: '80%' }}>
            Ver Detalles
            </Link>
        </div>
        </div>
    );
}
