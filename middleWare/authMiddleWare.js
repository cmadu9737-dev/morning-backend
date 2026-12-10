
// Authentication middleware
const jwt = require("jsonwebtoken");
const User = require("../model/userModel.js");

// Authenticate user using JWT
const authenticateUser = async (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Authorization header missing or invalid"
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await User.findById(decoded.id).select("-password");

        if (!user) {
            return res.status(401).json({
                message: "Unauthorized. User not found"
            });
        }

        req.user = user;

        next();

    } catch (error) {
        console.error("Authentication Error:", error);

        return res.status(401).json({
            message: "Unauthorized. Invalid token"
        });
    }
};

// Export middleware directly
module.exports = authenticateUser;
