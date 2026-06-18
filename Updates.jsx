import React from 'react';

export default function Updates() {
    return (
        <main className="main-content">
            <h2 className="page-title">Platform Updates</h2>
            <p style={{ color: '#555', marginBottom: '20px' }}> Stay informed with the latest announcements, feature rollouts, and news regarding ThinkScience.</p>
            
            <div style={{ border: '1px solid #eee', borderRadius: '6px', padding: '20px', marginBottom: '15px' }}>
                <span style={{ fontSize: '12px', background: '#00875a', color: '#fff', padding: '3px 8px', borderRadius: '4px', fontWeight: 'bold' }}>SYSTEM UPDATE</span>
                <h4 style={{ marginTop: '10px', color: '#1a1a1a' }}>ThinkScience Foundation Framework Online</h4>
                <p style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>The multi-page layout tracks for Medical, ICT/Engineering, and Education are structurally live. Internal admin testing has officially commenced.</p>
            </div>
        </main>
    );
}
