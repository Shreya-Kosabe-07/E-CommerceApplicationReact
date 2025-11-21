const jwt = require("jsonwebtoken");

const JWT_SECRET = process.env.JWT_SECRET || "secret123";

module.exports = (req, res, next) => {
    // support either custom `token` header or standard `Authorization: Bearer <token>`
    const headerToken = req.headers.token || req.headers['authorization'];
    let token = null;
    if (typeof headerToken === 'string') {
        if (headerToken.startsWith('Bearer ')) token = headerToken.split(' ')[1];
        else token = headerToken;
    }

    if (!token) return res.status(401).json({ message: "Unauthorized" });

    try {
        const data = jwt.verify(token, JWT_SECRET);
        req.userId = data.id || data._id;
        next();
    } catch (e) {
        return res.status(401).json({ message: "Invalid token" });
    }
};
