import React from 'react';

export default function About() {
    return (
        <main className="main-content">
            <h2 className="page-title">About ThinkScience</h2>
            <p style={{ color: '#555', lineHeight: '1.6', marginBottom: '15px' }}>
                ThinkScience is a multi-disciplinary knowledge portal designed to structure and share clean academic content across major technical fields.
            </p>
            <h3 style={{ color: '#00875a', marginTop: '25px', marginBottom: '10px' }}>Our Mission</h3>
            <p style={{ color: '#555', lineHeight: '1.6' }}>
                To provide a secure framework where scientific research, engineering protocols, and educational tools are reviewed, validated, and made accessible to students, professionals, and researchers alike.
            </p>
        </main>
    );
}
