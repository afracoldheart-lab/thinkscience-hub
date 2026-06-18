const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');

// AUTH SYSTEM ACCOUNT ARCHIVE BLUEPRINT HOUSING CHIEF + YOUR 3 SUB-ADMINS
const mockUsers = [
    { id: "u90", email: "admin@thinkscience.com", pass: "AdminPass2026", role: "admin", name: "Chief Moderator Afra" },
    
    // THE 3 SPECIFIC SUB-ADMIN PROFILE TARGETS
    { id: "u91", email: "medical.admin@thinkscience.com", pass: "MedPass2026", role: "admin", name: "Medical Sub-Admin" },
    { id: "u92", email: "ict.admin@thinkscience.com", pass: "IctPass2026", role: "admin", name: "ICT Sub-Admin" },
    { id: "u93", email: "edu.admin@thinkscience.com", pass: "EduPass2026", role: "admin", name: "Education Sub-Admin" },
    
    { id: "u02", email: "student@thinkscience.com", pass: "StudentPass2026", role: "student", name: "John Kato" }
];

router.post('/login', (req, res) => {
    const { email, password } = req.body;
    const user = mockUsers.find(u => u.email === email);
    
    if (!user || user.pass !== password) {
        return res.status(401).json({ error: "Access Denied. Invalid authorization parameters." });
    }

    const sessionToken = jwt.sign(
        { id: user.id, name: user.name, role: user.role },
        process.env.JWT_SECRET || 'ThinkScience_SuperSecure_CryptographicKey_2026',
        { expiresIn: '24h' }
    );

    res.status(200).json({
        message: "Login token verification success.",
        token: sessionToken,
        user: { name: user.name, role: user.role, email: user.email }
    });
});

module.exports = router;
