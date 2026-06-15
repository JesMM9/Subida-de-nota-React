import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const searchSchema = z.object({
    query: z.string()
        .min(3, { message: 'El término de búsqueda debe tener al menos 3 caracteres' })
        .trim(),
});

type SearchFormValues = z.infer<typeof searchSchema>;

export default function Layout() {
    const navigate = useNavigate();
    
    const { register, handleSubmit, formState: { errors, touchedFields }, reset } = useForm<SearchFormValues>({
        resolver: zodResolver(searchSchema),
        mode: 'onTouched',
        defaultValues: { query: '' }
    });

    const onSubmit = (data: SearchFormValues) => {
        navigate(`/search?q=${encodeURIComponent(data.query)}`);
        reset();
    };

    const showError = errors.query && (touchedFields.query || errors.query.type === 'too_small' || errors.query);

    return (
        <div style={{ fontFamily: 'sans-serif', minHeight: '100vh', backgroundColor: '#141414', color: '#fff' }}>
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 2rem', backgroundColor: '#000', borderBottom: '1px solid #222' }}>
            <Link to="/" style={{ color: '#E50914', fontSize: '1.5rem', fontWeight: 'bold', textDecoration: 'none' }}>
            CineQuery
            </Link>
            
            <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', position: 'relative' }}>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input
                    {...register('query')}
                    type="text"
                    placeholder="Buscar películas..."
                    style={{ padding: '0.6rem 1rem', borderRadius: '4px', border: '1px solid #333', width: '250px', backgroundColor: '#222', color: '#fff', outline: 'none' }}
                    />
                    <button type="submit" style={{ padding: '0.6rem 1rem', backgroundColor: '#E50914', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                    Buscar
                    </button>
                </div>

                {showError && (
                    <div style={{ 
                        position: 'absolute', 
                        top: '110%', 
                        right: '0', 
                        width: '100%', 
                        backgroundColor: 'rgba(229, 9, 20, 0.15)', 
                        border: '1px solid #E50914', 
                        color: '#ff4d4d', 
                        padding: '0.5rem 0.8rem', 
                        borderRadius: '6px', 
                        fontSize: '0.8rem',
                        boxSizing: 'border-box',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        zIndex: 10
                    }}>
                        <span style={{ flex: 1 }}>{errors.query?.message}</span>
                    </div>
                )}
            </form>
        </header>

        <main style={{ padding: '2rem' }}>
            <Outlet />
        </main>
        </div>
    );
}
