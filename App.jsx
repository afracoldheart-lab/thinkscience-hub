import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';

import Home from './pages/Home';
import Medical from './pages/Medical';
import IctEng from './pages/IctEng';
import Education from './pages/Education';
import About from './pages/About';
import Updates from './pages/Updates';
import Login from './pages/Login';
import AdminDesk from './pages/AdminDesk';
import UploadAsset from './pages/UploadAsset';

export default function App() {
    const [currentPath, setCurrentPath] = useState(window.location.pathname);
    const [globalSearch, setGlobalSearch] = useState(''); // The master search parameter string

    const navigate = (path) => {
        window.history.pushState({}, '', path);
        setCurrentPath(path);
    };

    useEffect(() => {
        const handleLocationChange = () => {
            setCurrentPath(window.location.pathname);
        };
        window.addEventListener('popstate', handleLocationChange);
        return () => window.removeEventListener('popstate', handleLocationChange);
    }, []);

    const renderActivePage = () => {
        switch (currentPath) {
            case '/': return <Home navigate={navigate} />;
            case '/medical': return <Medical searchText={globalSearch} />;
            case '/ict-engineering': return <IctEng searchText={globalSearch} />;
            case '/education': return <Education searchText={globalSearch} />;
            case '/about': return <About />;
            case '/updates': return <Updates />;
            case '/login': return <Login navigate={navigate} />;
            case '/admin': return <AdminDesk />;
            case '/upload': return <UploadAsset />;
            default: return <div className="main-content"><h2>404 — Location Displaced</h2></div>;
        }
    };

    return (
        <div className="app-container">
            <Header onNavigate={navigate} searchValue={globalSearch} onSearchChange={setGlobalSearch} />
            {renderActivePage()}
            <Footer />
        </div>
    );
}
