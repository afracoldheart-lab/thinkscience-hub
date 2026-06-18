import React, { useState, useEffect } from 'react';

export default function IctEng({ searchText = '' }) {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/content/public')
            .then(res => res.json())
            .then(data => {
                const ictData = data.filter(item => item.category === 'ict-engineering');
                setArticles(ictData);
                setLoading(false);
            })
            .catch(err => {
                console.error("API error:", err);
                setLoading(false);
            });
    }, []);

    // FIXED: Real-time search filter listening to your banner text field box inputs
    const filteredArticles = articles.filter(article => 
        article.title.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
        <main className="main-content">
            <h2 className="page-title">ICT & Engineering Track</h2>
            <p style={{ color: '#555', marginBottom: '25px' }}>Explore modern computing infrastructures and verified blueprints:</p>

            {loading ? (
                <p style={{ color: '#00875a', fontWeight: '500' }}>Syncing data lines...</p>
            ) : filteredArticles.length === 0 ? (
                <p style={{ color: '#888' }}>No approved computing documents match your general search parameters.</p>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {filteredArticles.map(article => (
                        <div key={article.id} style={{ borderLeft: '4px solid #00875a', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '0 4px 4px 0', border: '1px solid #e2e8f0', borderLeftWidth: '4px' }}>
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', backgroundColor: '#e6f4ea', border: '1px solid #a3cfbb', padding: '3px 8px', borderRadius: '20px', marginBottom: '8px' }}>
                                <span style={{ fontStyle: 'normal', fontWeight: '700', color: '#146c43', fontSize: '10px', textTransform: 'uppercase' }}>🛡️ Verified by Chief Architect Afra</span>
                            </div>
                            {article.imageUrl && (
                                <img src={article.imageUrl} alt="Document Graphic" style={{ width: '100%', maxHeight: '240px', objectFit: 'cover', borderRadius: '4px', marginBottom: '12px', display: 'block' }} />
                            )}
                            <h4 style={{ color: '#1a252c', fontSize: '18px', fontWeight: '700' }}>{article.title}</h4>
                            <p style={{ fontSize: '14px', color: '#4a5568', marginTop: '5px', lineHeight: '1.6' }}>{article.content || article.body}</p>
                            <p style={{ fontSize: '12px', color: '#94a3b8', borderTop: '1px solid #f1f5f9', paddingTop: '8px', marginTop: '10px' }}>Compiled by: {article.author}</p>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}
