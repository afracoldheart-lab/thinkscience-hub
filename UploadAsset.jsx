import React, { useState } from 'react';

export default function UploadAsset() {
    const [title, setTitle] = useState('');
    const [category, setCategory] = useState('medical-health');
    const [content, setContent] = useState('');
    const [imageString, setImageString] = useState(''); // Stores the converted file string
    const [fileName, setFileName] = useState('');

    // ENGINE: Reads the file from the local device gallery and turns it into base64 data
    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (!selectedFile) return;

        setFileName(selectedFile.name);

        const fileReader = new FileReader();
        fileReader.onloadend = () => {
            setImageString(fileReader.result); // This is your complete local image data string!
        };
        fileReader.readAsDataURL(selectedFile);
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();

        const token = localStorage.getItem('thinkscience_token');
        const newSubmission = { 
            title, 
            category, 
            content, 
            imageUrl: imageString // Dispatches the true device image asset text string
        };

        fetch('http://localhost:5000/api/content/upload', {
            method: 'POST',
            headers: { 
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json' 
            },
            body: JSON.stringify(newSubmission)
        })
        .then(res => res.json())
        .then(() => {
            alert("🎉 Document and local device image successfully uploaded to system store pipelines!");
            setTitle('');
            setContent('');
            setImageString('');
            setFileName('');
        })
        .catch(err => console.error("Upload process crash:", err));
    };

    return (
        <main className="main-content">
            <h2 className="page-title">Submit Dynamic Research Document</h2>
            
            <form onSubmit={handleFormSubmit} style={{ maxWidth: '600px', backgroundColor: '#fdfdfd', padding: '30px', borderRadius: '8px', border: '1px solid #e2e8f0' }}>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Document Title</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Enter article headline..." style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }} />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Academic Track Channel</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc' }}>
                        <option value="medical-health">Medical & Health</option>
                        <option value="ict-engineering">ICT & Engineering</option>
                        <option value="education">Education</option>
                    </select>
                </div>

                {/* REAL DEVICE CHOOSE-FILE ATTACHMENT BOX LINKED OVER YOUR STORAGE CODES */}
                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>📤 Upload Image from this Device</label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <label htmlFor="device-file-picker" style={{ backgroundColor: '#1a252c', color: '#fff', padding: '10px 16px', borderRadius: '4px', fontWeight: '600', cursor: 'pointer', fontSize: '14px' }}>
                            Choose Photo Gallery File
                        </label>
                        <input 
                            id="device-file-picker"
                            type="file" 
                            accept="image/*"
                            onChange={handleFileChange}
                            style={{ display: 'none' }} // Hides the ugly native browser button style
                        />
                        <span style={{ fontSize: '14px', color: '#64748b' }}>
                            {fileName || "No local asset selected yet"}
                        </span>
                    </div>
                    {imageString && (
                        <div style={{ marginTop: '10px' }}>
                            <img src={imageString} alt="Thumbnail Preview" style={{ height: '70px', borderRadius: '4px', border: '1px solid #eee' }} />
                        </div>
                    )}
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>Content Text (Supports Markdown Marks)</label>
                    <textarea rows="6" value={content} onChange={(e) => setContent(e.target.value)} required placeholder="Compose findings or paste text data arrays directly..." style={{ width: '100%', padding: '10px', borderRadius: '4px', border: '1px solid #ccc', fontFamily: 'inherit' }}></textarea>
                </div>

                <button type="submit" style={{ backgroundColor: '#00875a', color: '#fff', border: 'none', padding: '12px 20px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}>
                    Publish to System Sub-Layer 🚀
                </button>
            </form>
        </main>
    );
}
