import React from 'react';
import { Link } from '@tanstack/react-router';
import { ShoppingBag, Menu, Search } from 'lucide-react';

export default function Navbar() {
    return (
        <nav className="container">
            <Link to="/" className="logo">
                ANTIGRAVITY <span style={{ color: '#D4AF37' }}>FLORA</span>
            </Link>

            <div style={{ display: 'flex', gap: '40px', alignItems: 'center' }}>
                <Link to="/" style={{ fontWeight: 500 }}>Shop</Link>
                <a href="#" style={{ fontWeight: 500 }}>Care Guide</a>
                <a href="#" style={{ fontWeight: 500 }}>About</a>
            </div>

            <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
                <button><Search size={22} color="var(--color-primary)" /></button>
                <button className="btn" style={{ position: 'relative', padding: 8 }}>
                    <ShoppingBag size={22} color="var(--color-primary)" />
                    <span style={{
                        position: 'absolute', top: 0, right: 0,
                        background: '#D4AF37', width: '8px', height: '8px',
                        borderRadius: '50%'
                    }}></span>
                </button>
            </div>
        </nav>
    );
}
