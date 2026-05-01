import React from 'react';

export default function App() {
  return (
    <div style={{
      height: '100vh',
      background: '#111114',
      color: '#f0f0f2',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontFamily: 'system-ui, sans-serif',
      WebkitAppRegion: 'drag',
    }}>
      <div style={{ textAlign: 'center', WebkitAppRegion: 'no-drag' }}>
        <h1 style={{ color: '#163387', fontSize: '48px', margin: 0 }}>Unis</h1>
        <p style={{ opacity: 0.6, marginTop: '12px' }}>Desktop · v0.0.1</p>
      </div>
    </div>
  );
}