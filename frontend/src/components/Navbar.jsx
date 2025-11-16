import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  
  const isActive = (path) => location.pathname === path;
  
  return (
    <nav className="glass-effect" style={{ position: 'sticky', top: 0, zIndex: 50 }}>
      <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 1rem' }}>
        <div className="flex justify-between items-center" style={{ height: '5rem' }}>
          {/* Logo */}
          <Link 
            to="/" 
            className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent hover:scale-105 transition-transform duration-200"
            style={{ fontSize: '1.875rem', fontWeight: 'bold', textDecoration: 'none' }}
          >
            RayRoom
          </Link>
          
          {/* Navigation Links */}
          <div className="md:flex" style={{ display: 'flex', gap: '2rem' }}>
            <Link 
              to="/" 
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                isActive('/') 
                  ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
              style={{ 
                padding: '0.5rem 1rem', 
                borderRadius: '0.5rem', 
                fontWeight: '500', 
                transition: 'all 0.2s',
                textDecoration: 'none',
                backgroundColor: isActive('/') ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
                color: isActive('/') ? '#93c5fd' : '#d1d5db',
                border: isActive('/') ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid transparent'
              }}
            >
              Patients
            </Link>
            <Link 
              to="/researchcenter" 
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                isActive('/researchcenter') 
                  ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
              style={{ 
                padding: '0.5rem 1rem', 
                borderRadius: '0.5rem', 
                fontWeight: '500', 
                transition: 'all 0.2s',
                textDecoration: 'none',
                backgroundColor: isActive('/researchcenter') ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
                color: isActive('/researchcenter') ? '#93c5fd' : '#d1d5db',
                border: isActive('/researchcenter') ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid transparent'
              }}
            >
              Research Center
            </Link>
            <Link 
              to="/help" 
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                isActive('/help') 
                  ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30' 
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
              style={{ 
                padding: '0.5rem 1rem', 
                borderRadius: '0.5rem', 
                fontWeight: '500', 
                transition: 'all 0.2s',
                textDecoration: 'none',
                backgroundColor: isActive('/help') ? 'rgba(59, 130, 246, 0.2)' : 'transparent',
                color: isActive('/help') ? '#93c5fd' : '#d1d5db',
                border: isActive('/help') ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid transparent'
              }}
            >
              Help
            </Link>
          </div>
          
          {/* Mobile menu button (placeholder for future implementation) */}
          <div className="md:hidden">
            <button className="text-gray-300 hover:text-white p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}