import React, { useState, useEffect } from 'react';

export default function AdminDesk() {
    const [pendingItems, setPendingItems] = useState([]);
    const [telemetry, setTelemetry] = useState({ totalArticles: 0, approvedArticles: 0, pendingReviews: 0, activeAdminsOnline: 4 });
    const [loading, setLoading] = useState(true);
    const [errorMsg, setErrorMsg] = useState('');

    const fetchPendingQueue = () => {
        const token = localStorage.getItem('thinkscience_token');

        fetch('http://localhost:5000/api/content/admin/pending', {
            method: 'GET',
            headers: { 
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        })
        .then(res => {
            if (!res.ok) throw new Error("Access Denied. Admin privileges required.");
            return res.json();
        })
        .then(data => {
            setPendingItems(data.queue || []);
            if (data.telemetry) setTelemetry(data.telemetry);
            setLoading(false);
        })
        .catch(err => {
            setErrorMsg(err.message);
            setLoading(false);
        });
    };

    useEffect(() => {
        fetchPendingQueue();
    }, []);

    const handleModeration = (id, choice) => {
        const token = localStorage.getItem('thinkscience_token');

        fetch('http://localhost:5000/api/content/admin/moderate/' + id, {
            method: 'POST',
            headers: { 
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ action: choice })
        })
        .then(res => res.json())
        .then(() => {
            alert('Decision Processed: Content successfully marked as ' + choice);
            fetchPendingQueue();
        })
        .catch(err => console.error("Moderation Error:", err));
    };

    // FIXED: FRONTEND TRIGGER DISPATCHING PURGE COMMAND TO PORT 5000 API SERVER
    const handleDelete = (id) => {
        if (!window.confirm("Are you absolutely certain you want to permanently purge this article from database systems?")) return;
        const token = localStorage.getItem('thinkscience_token');

        fetch('http://localhost:5000/api/content/admin/delete/' + id, {
            method: 'DELETE',
            headers: { 
                'Authorization': 'Bearer ' + token,
                'Content-Type': 'application/json'
            }
        })
        .then(res => {
            if (!res.ok) throw new Error("Wipe operation failed. Sub-Admins cannot delete Chief Architect Afra's articles.");
            return res.json();
        })
        .then(() => {
            alert("🗑️ Article purged from file storage tracking lines completely!");
            fetchPendingQueue();
        })
        .catch(err => alert(err.message));
    };

    if (errorMsg) {
        return (
            <main className="main-content">
                <div style={{ backgroundColor: '#ffdede', color: '#ba1a1a', padding: '20px', borderRadius: '6px', border: '1px solid #ba1a1a' }}>
                    🔒 <strong>Security Halt:</strong> {errorMsg}
                </div>
            </main>
        );
    }

    return (
        <main className="main-content">
            <h2 className="page-title">Admin Review Desk</h2>

            {/* Live System Telemetry Analytics */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '35px' }}>
                <div style={{ padding: '20px', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0', textAlign: 'center' }}>
                    <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase' }}>Database Total Records</span>
                    <h3 style={{ fontSize: '28px', color: '#1a252c', marginTop: '5px' }}>{telemetry.totalArticles}</h3>
                </div>
                <div style={{ padding: '20px', background: '#ecfdf5', borderRadius: '8px', border: '1px solid #a7f3d0', textAlign: 'center' }}>
                    <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#047857', textTransform: 'uppercase' }}>Approved Public Assets</span>
                    <h3 style={{ fontSize: '28px', color: '#065f46', marginTop: '5px' }}>{telemetry.approvedArticles}</h3>
                </div>
                <div style={{ padding: '20px', background: telemetry.pendingReviews > 0 ? '#fff7ed' : '#f8fafc', borderRadius: '8px', border: telemetry.pendingReviews > 0 ? '1px solid #ffedd5' : '1px solid #e2e8f0', textAlign: 'center' }}>
                    <span style={{ fontSize: '11px', fontWeight: 'bold', color: telemetry.pendingReviews > 0 ? '#c2410c' : '#64748b', textTransform: 'uppercase' }}>Pending Moderation Queue</span>
                    <h3 style={{ fontSize: '28px', color: telemetry.pendingReviews > 0 ? '#9a3412' : '#1a252c', marginTop: '5px' }}>{telemetry.pendingReviews}</h3>
                </div>
                <div style={{ padding: '20px', background: '#eff6ff', borderRadius: '8px', border: '1px solid #bfdbfe', textAlign: 'center' }}>
                    <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#1d4ed8', textTransform: 'uppercase' }}>Admins Active Network</span>
                    <h3 style={{ fontSize: '28px', color: '#1e40af', marginTop: '5px' }}>{telemetry.activeAdminsOnline} / 4</h3>
                </div>
            </div>

            <p style={{ color: '#555', marginBottom: '20px' }}>Review and manage platform submissions:</p>

            {loading ? (
                <p style={{ color: '#00875a', fontWeight: 'bold' }}>Syncing telemetry loops...</p>
            ) : pendingItems.length === 0 ? (
                <div style={{ backgroundColor: '#f9f9f9', padding: '30px', borderRadius: '6px', textAlign: 'center', border: '1px dashed #ccc', color: '#666' }}>
                    🎉 All clear! No pending submissions require verification right now.
                </div>
            ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {pendingItems.map(item => (
                        <div key={item.id} style={{ border: '1px solid #ddd', borderRadius: '6px', padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#ffffff' }}>
                            <div>
                                <span style={{ fontSize: '11px', background: '#1a252c', color: '#fff', padding: '3px 6px', borderRadius: '4px', fontWeight: 'bold', textTransform: 'uppercase' }}>{item.category}</span>
                                <h4 style={{ marginTop: '10px', color: '#1a1a1a', fontSize: '18px' }}>"{item.title}"</h4>
                                <p style={{ fontSize: '13px', color: '#666', marginTop: '3px' }}>Submitted by: <strong>{item.author}</strong></p>
                            </div>
                            
                            {/* FIXED UPGRADE OPERATIONAL CONTROLS INTERFACE */}
                            <div style={{ display: 'flex', gap: '10px' }}>
                                <button onClick={() => handleModeration(item.id, 'approved')} style={{ backgroundColor: '#00875a', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Approve ✅</button>
                                <button onClick={() => handleDelete(item.id)} style={{ backgroundColor: '#ba1a1a', color: '#fff', border: 'none', padding: '10px 16px', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>Delete 🗑️</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}
