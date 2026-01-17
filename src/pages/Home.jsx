import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from '@tanstack/react-router';
import { plants } from '../data/plants';
import heroImg from '../assets/hero.png';
import { ArrowRight, Loader2 } from 'lucide-react';

const fetchPlants = async () => {
    // Simulate network delay for that authentic "loading" feel
    await new Promise(resolve => setTimeout(resolve, 600));
    return plants;
};

export default function Home() {
    const { data, isLoading } = useQuery({ queryKey: ['plants'], queryFn: fetchPlants });

    return (
        <div>
            {/* Hero Section */}
            <header style={{
                backgroundImage: `linear-gradient(rgba(26,60,52,0.5), rgba(26,60,52,0.3)), url(${heroImg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '85vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                textAlign: 'center',
                position: 'relative',
                borderRadius: '0 0 40px 40px',
                overflow: 'hidden'
            }}>
                <div className="container animate-fade-in" style={{ position: 'relative', zIndex: 10 }}>
                    <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', marginBottom: '1.5rem', fontWeight: 300, lineHeight: 1.1 }}>
                        Botanical <span style={{ fontWeight: 700, display: 'block' }}>Elegance</span>
                    </h1>
                    <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem', opacity: 0.9 }}>
                        Curated greenery for the modern sanctuary. Discover our exclusive collection of rare and resilient plants.
                    </p>
                    <button className="btn btn-primary" style={{ backgroundColor: '#D4AF37', color: '#1A3C34', padding: '16px 32px', fontSize: '1.1rem' }}>
                        Explore Collection
                    </button>
                </div>
            </header>

            {/* List Section */}
            <section className="container" style={{ padding: '100px 24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: '60px' }}>
                    <div>
                        <h2 style={{ fontSize: '2.5rem', color: 'var(--color-primary)', marginBottom: '10px' }}>Curated Selection</h2>
                        <p style={{ color: 'var(--color-text-light)' }}>Hand-picked for your home.</p>
                    </div>
                    <button className="btn btn-outline">Filter by Type</button>
                </div>

                {isLoading ? (
                    <div style={{ display: 'flex', justifyContent: 'center', padding: '100px' }}>
                        <Loader2 className="animate-spin" size={48} color="var(--color-primary)" />
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '40px' }}>
                        {data.map(plant => (
                            <Link to={`/plants/${plant.id}`} key={plant.id} style={{ textDecoration: 'none' }}>
                                <div className="card" style={{
                                    background: 'white',
                                    borderRadius: '24px',
                                    overflow: 'hidden',
                                    boxShadow: 'var(--shadow-sm)',
                                    transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                                    height: '100%',
                                    position: 'relative'
                                }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.transform = 'translateY(-12px)';
                                        e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.transform = 'translateY(0)';
                                        e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
                                    }}
                                >
                                    <div style={{ height: '320px', overflow: 'hidden' }}>
                                        <img src={plant.image} alt={plant.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                                            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
                                            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                                        />
                                    </div>
                                    <div style={{ padding: '28px' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                                            <span style={{ textTransform: 'uppercase', fontSize: '0.75rem', fontWeight: 700, color: '#8FBC8F', letterSpacing: '1px' }}>
                                                {plant.category}
                                            </span>
                                            <span style={{ fontWeight: 600, color: 'var(--color-primary)' }}>${plant.price}</span>
                                        </div>
                                        <h3 style={{ fontSize: '1.5rem', marginBottom: '12px', color: '#1A3C34' }}>{plant.name}</h3>

                                        <div style={{ display: 'flex', alignItems: 'center', color: '#D4AF37', fontWeight: 600, fontSize: '0.9rem' }}>
                                            View Details <ArrowRight size={16} style={{ marginLeft: '6px' }} />
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
