import React, { useState, useEffect } from 'react';

export default function Education() {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch approved database elements from your central API server
        fetch('http://localhost:5000/api/content/public')
            .then(res => res.json())
            .then(data => {
                // Filter down explicitly for your education category track
                const eduData = data.filter(item => item.category === 'education');
                setArticles(eduData);
                setLoading(false);
            })
            .catch(err => {
                console.error("Error connecting to ThinkScience Education API:", err);
                setLoading(false);
            });
    }, []);

    return (
        <main className="main-content">
            <h2 className="page-title">Academic Education Track</h2>
            <p style={{ color: '#555', lineHeight: '1.6', marginBottom: '20px' }}>
                Dedicated to advanced pedagogy mapping, open-access curriculum architectures, and digital learning methodologies.
            </p>

            {loading ? (
                <p style={{ color: '#00875a', fontWeight: '500' }}>Synchronizing data pipelines...</p>
            ) : articles.length === 0 ? (
                <p style={{ color: '#888' }}>No approved academic papers active in this track channel yet.</p>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {articles.map(article => (
                        <div key={article.id} style={{ borderLeft: '4px solid #00875a', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '0 4px 4px 0' }}>
                            <h4 style={{ color: '#1a1a1a', fontSize: '18px' }}>{article.title}</h4>
                            <p style={{ fontSize: '14px', color: '#666', marginTop: '5px' }}>
                                Published by: <strong>{article.author}</strong> | Status: <span style={{ color: '#00875a', fontWeight: 'bold' }}>{article.status}</span>
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}
