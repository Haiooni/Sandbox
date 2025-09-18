import React from 'react';

const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export default function App() {
  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: 24 }}>
      <h1>PCPartPicker Clone</h1>
      <p>Frontend is running. API base URL: {apiUrl}</p>
      <p>
        Health check endpoint:{' '}
        <a href={`${apiUrl}/health`} target="_blank" rel="noreferrer">
          {`${apiUrl}/health`}
        </a>
      </p>
    </div>
  );
}
