const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Middleware to protect routes
const protect = async (req, res, next) => {
    try {
        let token = req.headers.authorization;

        if (token && token.startsWith("Bearer")) {
            token = token.split(" ")[1]; // Extract the token from the "Bearer" prefix
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = await User.findById(decoded.id).select("-password"); // Exclude password from the user object
            next(); // Proceed to the next middleware or route handler

        }else { 
            res.status(401).json({ message: "Not authorized, no token" });
        }

    } catch (error) {
        res.status(401).json({ message: "Token Failed", error: error.message });
    }
};


// Middleware for Admin-only access
const adminOnly = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        next(); // Proceed to the next middleware or route handler
    } else {
        res.status(403).json({ message: "Access denied, admin only" });
    }
};


module.exports = { protect, adminOnly };
// The protect middleware checks if the request has a valid JWT token in the Authorization header.
//  If valid, it decodes the token and fetches the user from the database, 
// attaching it to the request object. If not valid, it sends a 401 Unauthorized response.