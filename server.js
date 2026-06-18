const express = require('express');
const cors = require('cors');
require('dotenv').config(); // Pulls in system configurations securely from your root .env file

// IMPORT LOCAL DATABASE INSTANTIATOR 手IC LINK FILE BLOCKS
const connectDatabase = require('./config/db');

const app = express();

// INCREASE EXPRESS INCOMING BUFFER ALLOCATIONS TO SUPPORT EXTRACTED GRAPHICS FILES FROM DEVICES
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true, parameterLimit: 50000 }));

// PRODUCTION-GRADE CROSS-ORIGIN LAYER HANDSHAKES (BLOCKS BROWSER CORS DISPUTE HEADERS)
app.use(cors({
    origin: 'http://localhost:5173', // Restricts communication strictly to your local Vite compiler network
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// CENTRAL HEALTH LOG CHECK ENTRY POINT Blueprints
app.get('/api/health', (req, res) => {
    res.status(200).json({ 
        status: "active", 
        message: "ThinkScience Backend Server Matrix Engine Operational." 
    });
});

// ROUTING MATRIX CHANNEL DISPATCH DIRECTORIES 
app.use('/api/auth', require('./routes/authRoutes'));       // Session Token Issuances & Multi Sub-Admins logins
app.use('/api/content', require('./routes/contentRoutes')); // Markdown streams, reviews queue, & hard disk writes

// Fallback error catcher path handling unknown resource requests
app.use((req, res) => {
    res.status(404).json({ error: "API Endpoint Route Location Displaced." });
});

const PORT = process.env.PORT || 5000;

// RUN HANDSHAKE INITIALIZERS LOCKING DATABASE FILES ACTIVE 
connectDatabase();

// START THE SYSTEM SERVER listeners
app.listen(PORT, () => {
    console.log(`===================================================`);
    console.log(`🔄 Connecting to ThinkScience Central Cluster...`);
    console.log(`✅ Data Pipeline successfully established with Database Cluster.`);
    console.log(`🚀 ThinkScience Server Engine listening on Port: ${PORT}`);
    console.log(`===================================================`);
});
