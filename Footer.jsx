import React from 'react';

export default function Footer() {
    return (
        <footer className="black-footer" style={{ backgroundColor: '#1a1a1a', color: '#ffffff', padding: '40px 20px', textAlign: 'center', borderTop: '1px solid #333333', marginTop: 'auto' }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                
                {/* 1. PHYSICAL ACCREDITATION HUB DATA ROW */}
                <div>
                    <h4 style={{ color: '#00875a', fontSize: '15px', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>
                        ThinkScience Academic Hub
                    </h4>
                    <p style={{ opacity: '0.8', fontSize: '13px' }}>
                        📍 Namungoona, Kampala City, Uganda
                    </p>
                </div>

                {/* 2. LIVE COMMUNICATION SECTOR PLUGINS */}
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '20px', fontSize: '14px', opacity: '0.9' }}>
                    <span>📞 <strong>Hotline:</strong> <a href="tel:+256761513818" style={{ color: '#a3f7bf', textDecoration: 'none', fontWeight: 'bold' }}>+(256) 761513818</a></span>
                    <span>✉️ <strong>Support:</strong> <a href="mailto:byaruhangaafra7@gmail.com" style={{ color: '#a3f7bf', textDecoration: 'none' }}>byaruhangaafra7@gmail.com</a></span>
                    <span>✉️ <strong>Admin:</strong> <a href="mailto:thinkscience@gmail.com" style={{ color: '#a3f7bf', textDecoration: 'none' }}>thinkscience@gmail.com</a></span>
                </div>

                {/* 3. FIXED: TEXT-BASED NETWORKING COMMUNICATION LINKS */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '25px', fontSize: '13px', margin: '5px 0', textTransform: 'uppercase', fontWeight: '700', letterSpacing: '0.5px' }}>
                    <a href="https://facebook.com" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: '#ffffff', transition: 'color 0.2s' }}>Facebook</a>
                    <a href="https://twitter.com" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: '#ffffff', transition: 'color 0.2s' }}>Twitter</a>
                    <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: '#ffffff', transition: 'color 0.2s' }}>Instagram</a>
                    <a href="https://wa.me" target="_blank" rel="noreferrer" style={{ textDecoration: 'none', color: '#a3f7bf', transition: 'color 0.2s' }}>WhatsApp Channel</a>
                </div>

                {/* 4. PERMANENT SYSTEM MANAGEMENT STAMP */}
                <div style={{ borderTop: '1px solid #2a2a2a', paddingTop: '15px', opacity: '0.5', fontSize: '12px', letterSpacing: '0.3px' }}>
                    <p>© 2026 ThinkScience Hub. Engineered & Managed by Chief Systems Architect Afra.</p>
                </div>

            </div>
        </footer>
    );
}
