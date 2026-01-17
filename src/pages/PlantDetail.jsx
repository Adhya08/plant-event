import React from 'react';
import { useParams, Link } from '@tanstack/react-router';
import { useQuery } from '@tanstack/react-query';
import { plants } from '../data/plants';
import { ArrowLeft, Droplets, Sun, Activity, ShoppingBag } from 'lucide-react';

const fetchPlant = async (id) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return plants.find(p => p.id === id);
};

export default function PlantDetail() {
    // In TanStack Router 1.0+, useParams is strict if using file-based routing or generated types.
    // For manual setup without TS, we might need to rely on the route tree context or just use `useMatches` or simpler `useParams`.
    // Correct usage for manual: const params = useParams({ from: '/plants/$plantId' })
    // But since I don't have the context of the parent route ID easily inferred in JS without type gen, 
    // I will try to use `useParams({ strict: false })` or just `useParams()`.
    const params = useParams({ strict: false });
    const plantId = params.plantId;

    const { data: plant, isLoading } = useQuery({
        queryKey: ['plant', plantId],
        queryFn: () => fetchPlant(plantId)
    });

    if (isLoading) return <div style={{ height: '80vh', display: 'flex', justifyContent: 'center', alignItems: 'center', color: '#1A3C34' }}>Loading...</div>;
    if (!plant) return <div className="container" style={{ margin: '100px auto' }}>Plant not found <Link to="/">Go back</Link></div>;

    return (
        <div className="container" style={{ padding: '40px 24px 100px' }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', marginBottom: '40px', fontWeight: 600, color: 'var(--color-primary)' }}>
                <ArrowLeft size={20} style={{ marginRight: '8px' }} />
                Back to Collection
            </Link>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
                <div className="animate-fade-in">
                    <div style={{
                        borderRadius: '40px',
                        overflow: 'hidden',
                        boxShadow: 'var(--shadow-lg)',
                        height: '600px',
                        backgroundColor: '#fff'
                    }}>
                        <img src={plant.image} alt={plant.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                </div>

                <div className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
                    <span style={{ color: '#8FBC8F', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '16px', display: 'block' }}>
                        {plant.category}
                    </span>
                    <h1 style={{ fontSize: '3.5rem', lineHeight: 1.1, marginBottom: '8px', color: '#1A3C34' }}>{plant.name}</h1>
                    <p style={{ fontSize: '1.25rem', color: '#6B7C75', marginBottom: '32px', fontStyle: 'italic' }}>
                        {plant.scientificName}
                    </p>

                    <div style={{ display: 'flex', gap: '40px', marginBottom: '40px', borderTop: '1px solid #E0ECE4', borderBottom: '1px solid #E0ECE4', padding: '32px 0' }}>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', color: '#1A3C34', fontWeight: 600, marginBottom: '8px' }}>
                                <Sun size={20} style={{ marginRight: '8px', color: '#D4AF37' }} /> Light
                            </div>
                            <div style={{ color: '#6B7C75' }}>{plant.light}</div>
                        </div>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', color: '#1A3C34', fontWeight: 600, marginBottom: '8px' }}>
                                <Droplets size={20} style={{ marginRight: '8px', color: '#6CB4EE' }} /> Water
                            </div>
                            <div style={{ color: '#6B7C75' }}>{plant.water}</div>
                        </div>
                        <div>
                            <div style={{ display: 'flex', alignItems: 'center', color: '#1A3C34', fontWeight: 600, marginBottom: '8px' }}>
                                <Activity size={20} style={{ marginRight: '8px', color: '#FB8C00' }} /> Difficulty
                            </div>
                            <div style={{ color: '#6B7C75' }}>{plant.difficulty}</div>
                        </div>
                    </div>

                    <p style={{ fontSize: '1.1rem', color: '#4A5D56', marginBottom: '40px', lineHeight: 1.8 }}>
                        {plant.description}
                    </p>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                        <span style={{ fontSize: '2rem', fontWeight: 700, color: '#1A3C34' }}>${plant.price}</span>
                        <button className="btn btn-primary" style={{ padding: '16px 48px', fontSize: '1.1rem' }}>
                            <ShoppingBag size={20} style={{ marginRight: '12px' }} />
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
