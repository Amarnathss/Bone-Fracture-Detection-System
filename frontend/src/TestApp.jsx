import React from 'react';

function TestApp() {
  return (
    <div style={{ 
      padding: '20px', 
      backgroundColor: '#1f2937', 
      color: 'white', 
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ color: '#60a5fa', fontSize: '2rem', marginBottom: '1rem' }}>
        🎉 React is Working!
      </h1>
      <p style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>
        If you can see this, React is successfully rendering components.
      </p>
      
      <div style={{ 
        backgroundColor: '#374151', 
        padding: '20px', 
        borderRadius: '8px', 
        marginTop: '20px',
        border: '1px solid #4b5563'
      }}>
        <h2 style={{ color: '#10b981', marginBottom: '1rem' }}>Status Check</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          <li style={{ marginBottom: '0.5rem' }}>✅ React: Working</li>
          <li style={{ marginBottom: '0.5rem' }}>✅ Vite: Working</li>
          <li style={{ marginBottom: '0.5rem' }}>✅ CSS: Working</li>
        </ul>
      </div>

      <div style={{ 
        backgroundColor: '#1e40af', 
        color: 'white', 
        padding: '15px', 
        borderRadius: '8px',
        marginTop: '20px',
        textAlign: 'center'
      }}>
        <p style={{ margin: 0, fontWeight: 'bold' }}>
          Server running on: http://localhost:5174/
        </p>
      </div>
    </div>
  );
}

export default TestApp;