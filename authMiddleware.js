const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
    // Look for the authorization token key inside the request header
    const token = req.header('Authorization');

    if (!token) {
        return res.status(401).json({ error: "Access Denied. No active session token provided." });
    }

    try {
        // Strip the standard "Bearer " prefix if it exists in the string headers
        const cleanToken = token.startsWith('Bearer ') ? token.slice(7, token.length).trimLeft() : token;
        
        // Decrypt and verify the authentication token matches your hidden system secret key
        const verifiedUser = jwt.verify(cleanToken, process.env.JWT_SECRET || 'ThinkScience_Fallback_Secret');
        
        // Attach user profile information directly to the request engine object
        req.user = verifiedUser;
        
        next(); // Execution checks passed. Proceed safely to the route logic.
    } catch (err) {
        res.status(400).json({ error: "Session validation token is invalid or expired." });
    }
};
