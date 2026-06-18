import React, { useState, useEffect } from 'react';

export default function Medical({ searchText }) {
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:5000/api/content/public')
            .then(res => res.json())
            .then(data => {
                setArticles(data.filter(item => item.category === 'medical-health'));
                setLoading(false);
            })
            .catch(err => {
                console.error("API error:", err);
                setLoading(false);
            });
    }, []);

    const parseMarkdownToHTML = (text) => {
        if (!text) return '';
        let html = text;
        html = html.replace(/^### (.*$)/gim, '<h5 style="margin:10px 0 5px 0; color:#1a252c; font-size:16px;">$1</h5>');
        html = html.replace(/^\* (.*$)/gim, '<li style="margin-left:15px; font-size:14px; color:#4a5568;">$1</li>');
        html = html.replace(/\*\*(.*)\*\*/gim, '<strong>$1</strong>');
        return html;
    };

    const filteredArticles = articles.filter(article => 
        article.title.toLowerCase().includes(searchText.toLowerCase())
    );

    return (
        <main className="main-content">
            <h2 className="page-title">Medical & Health Sciences</h2>
            
            {loading ? (
                <p style={{ color: '#00875a', fontWeight: 'bold' }}>Synchronizing streams...</p>
            ) : filteredArticles.length === 0 ? (
                <p style={{ color: '#888' }}>No approved entries found matching criteria maps.</p>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
                    {filteredArticles.map(article => (
                        <div key={article.id} style={{ borderLeft: '4px solid #00875a', padding: '20px', backgroundColor: '#ffffff', borderRadius: '0 6px 6px 0', border: '1px solid #e2e8f0', borderLeftWidth: '4px' }}>
                            
                            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: '#e6f4ea', border: '1px solid #a3cfbb', padding: '4px 10px', borderRadius: '20px', marginBottom: '12px' }}>
                                <span style={{ fontStyle: 'normal', fontWeight: '700', color: '#146c43', fontSize: '11px', textTransform: 'uppercase' }}>🛡️ Verified by Chief Architect Afra</span>
                            </div>

                            {/* UPGRADE 3 DISPLAY: If an article configuration contains an image url link text string, render it */}
                            {article.imageUrl && (
                                <img src={article.imageUrl} alt="Document Graphic" style={{ width: '100%', maxHeight: '280px', objectFit: 'cover', borderRadius: '4px', marginBottom: '12px', display: 'block' }} />
                            )}

                            <h4 style={{ color: '#1a1a1a', fontSize: '20px', fontWeight: '700' }}>{article.title}</h4>
                            
                            <div style={{ margin: '12px 0', lineHeight: '1.6' }} dangerouslySetInnerHTML={{ __html: parseMarkdownToHTML(article.content || article.body) }} />

                            <p style={{ fontSize: '12px', color: '#94a3b8', borderTop: '1px solid #f1f5f9', paddingTop: '8px' }}>
                                Contributed by: <strong>{article.author}</strong>
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}
