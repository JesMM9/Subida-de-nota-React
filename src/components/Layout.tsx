import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import * as z from 'zod';

const searchSchema = z.object({
    query: z.string()
        .min(3, { message: 'El término de búsqueda debe tener al menos 3 caracteres' })
        .trim(),
    });

    type SearchFormValues = z.infer<typeof searchSchema>;

    export default function Layout() {
    const navigate = useNavigate();
    
    const { register, handleSubmit, formState: { errors }, reset } = useForm<SearchFormValues>({
        defaultValues: { query: '' }
    });

    const onSubmit = (data: SearchFormValues) => {
        navigate(`/search?q=${encodeURIComponent(data.query)}`);
        reset();
    };

    return (
        <div style={{ fontFamily: 'sans-serif', minHeight: '100vh', backgroundColor: '#141414', color: '#fff' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', backgroundColor: '#000' }}>
            <Link to="/" style={{ color: '#E50914', fontSize: '1.5rem', fontWeight: 'bold', textDecoration: 'none' }}>
            CineQuery
            </Link>
            
            <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                {...register('query')}
                type="text"
                placeholder="Buscar películas..."
                style={{ padding: '0.5rem', borderRadius: '4px', border: 'none', width: '250px' }}
                />
                <button type="submit" style={{ padding: '0.5rem 1rem', backgroundColor: '#E50914', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                Buscar
                </button>
            </div>
            {errors.query && (
                <span style={{ color: '#E50914', fontSize: '0.8rem', position: 'absolute', bottom: '-1.2rem' }}>
                {errors.query.message}
                </span>
            )}
            </form>
        </header>

        <main style={{ padding: '2rem' }}>
            <Outlet />
        </main>
        </div>
    );
}
