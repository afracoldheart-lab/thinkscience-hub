import React from 'react';

export default function Home() {
    return (
        <main className="main-content">
            <h2 className="page-title">Welcome to ThinkScience</h2>
            
            <p style={{ fontSize: '18px', lineHeight: '1.6', color: '#555555', marginBottom: '30px' }}>
                A multi-disciplinary premium platform dedicated to verified knowledge mapping, advanced academic exploration, and streamlined peer reviews.
            </p>

            {/* Quick-Access Grid Layout for the Categories */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' }}>
                
                <div style={{ border: '1px solid #dddddd', padding: '20px', borderRadius: '6px' }}>
                    <h3 style={{ color: '#00875a', marginBottom: '10px' }}>Medical & Health</h3>
                    <p style={{ fontSize: '14px', color: '#666666' }}>Explore verified clinical studies, epidemiology data, and global health research.</p>
                </div>

                <div style={{ border: '1px solid #dddddd', padding: '20px', borderRadius: '6px' }}>
                    <h3 style={{ color: '#00875a', marginBottom: '10px' }}>ICT & Engineering</h3>
                    <p style={{ fontSize: '14px', color: '#666666' }}>Deep dive into software engineering tracks, computing structures, and civil design metrics.</p>
                </div>

                <div style={{ border: '1px solid #dddddd', padding: '20px', borderRadius: '6px' }}>
                    <h3 style={{ color: '#00875a', marginBottom: '10px' }}>Education</h3>
                    <p style={{ fontSize: '14px', color: '#666666' }}>Modern learning management tools, advanced curriculum setups, and pedagogical methodologies.</p>
                </div>

            </div>
        </main>
    );
}
