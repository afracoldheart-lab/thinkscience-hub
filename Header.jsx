import React, { useState } from 'react';

export default function Header({ onNavigate, searchValue, onSearchChange }) {
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const token = localStorage.getItem('thinkscience_token');
    const userName = localStorage.getItem('user_name') || 'User Profiling';
    const userRole = localStorage.getItem('user_role');

    const handleClick = (e, path) => {
        e.preventDefault();
        setDropdownOpen(false);
        onNavigate(path);
    };

    const handleSignOut = () => {
        localStorage.removeItem('thinkscience_token');
        localStorage.removeItem('user_role');
        localStorage.removeItem('user_name');
        setDropdownOpen(false);
        alert("Session cleared. Signed out.");
        window.location.href = "/";
    };

    return (
        <header className="green-banner">
            {/* NEW ISOLATED LAYER: Holds your water animations safely so they don't clip the menu */}
            <div className="header-water-sandbox"></div>

            {/* Left Brand Area */}
            <div className="brand-wrapper" style={{ cursor: 'pointer' }} onClick={(e) => handleClick(e, '/')}>
                <div className="artistic-logo-emblem"></div>
                <div className="logo-text-wrapper">
                    <h1>Think<span>Science</span></h1>
                </div>
            </div>

            {/* CENTRAL SYSTEM-WIDE DYNAMIC GENERAL SEARCH INPUT BOX */}
            <input 
                type="text"
                className="general-search-bar"
                placeholder="🔍 General Search entire platform..."
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
            />

            {/* Right Control Links Row */}
            <nav style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <ul className="top-nav">
                    <li><a href="/" onClick={(e) => handleClick(e, '/')} className="nav-link">Home</a></li>
                    <li><a href="/medical" onClick={(e) => handleClick(e, '/medical')} className="nav-link">Medical</a></li>
                    <li><a href="/ict-engineering" onClick={(e) => handleClick(e, '/ict-engineering')} className="nav-link">ICT/Eng</a></li>
                    <li><a href="/education" onClick={(e) => handleClick(e, '/education')} className="nav-link">Education</a></li>
                    <li><a href="/about" onClick={(e) => handleClick(e, '/about')} className="nav-link">About</a></li>
                    <li><a href="/updates" onClick={(e) => handleClick(e, '/updates')} className="nav-link">Updates</a></li>
                </ul>

                {!token ? (
                    <a href="/login" onClick={(e) => handleClick(e, '/login')} className="nav-link login-btn">Login</a>
                ) : (
                    <div className="account-menu-container">
                        <button onClick={() => setDropdownOpen(!dropdownOpen)} className="account-trigger-btn">
                            👤 Menu ▼
                        </button>
                        
                        {dropdownOpen && (
                            <div className="account-dropdown-box">
                                <span className="dropdown-username-header">🆔 {userName}</span>
                                <a href="/upload" onClick={(e) => handleClick(e, '/upload')} className="dropdown-item-link">➕ Submit Paper</a>
                                {userRole === 'admin' && (
                                    <a href="/admin" onClick={(e) => handleClick(e, '/admin')} className="dropdown-item-link">🛡️ Admin Desk</a>
                                )}
                                <div style={{ borderTop: '1px solid #edf2f7', margin: '4px 0' }}></div>
                                <button onClick={handleSignOut} className="dropdown-item-link" style={{ color: '#000000', fontWeight: 'bold' }}>
                                    🚪 Sign Out
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </nav>
        </header>
    );
}
