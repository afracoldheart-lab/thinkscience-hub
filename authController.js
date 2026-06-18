const jwt = require('jsonwebtoken');

// Mock User Database Profile records
const mockUsers = [
    { id: "u91", email: "admin@thinkscience.com", pass: "AdminPass2026", role: "admin", name: "Chief Moderator" },
    { id: "u02", email: "student@thinkscience.com", pass: "StudentPass2026", role: "student", name: "John Kato" }
];

// Controller logic to process secure user login sessions
exports.loginUser = (req, res) => {
    const { email, password } = req.body;

    const user = mockUsers.find(u => u.email === email);
    
    if (!user || user.pass !== password) {
        return res.status(401).json({ error: "Access Denied. Invalid email or password." });
    }

    // Encrypt security credentials into a single tracking token
    const sessionToken = jwt.sign(
        { id: user.id, name: user.name, role: user.role },
        process.env.JWT_SECRET || 'ThinkScience_Fallback_Secret',
        { expiresIn: '24h' }
    );

    res.status(200).json({
        message: "Login session established successfully.",
        token: sessionToken,
        user: { name: user.name, role: user.role, email: user.email }
    });
};
