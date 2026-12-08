const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({
        message: "Authorization token tidak ditemukan.",
      });
    }

    const [scheme, token] = authHeader.split(" ");
    if (!token || scheme.toLowerCase() !== "bearer") {
      return res.status(401).json({
        message: "Format token tidak valid. Gunakan: Bearer <token>.",
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    return next();
  } catch (error) {
    return res.status(401).json({
      message: "Token tidak valid atau telah kadaluarsa.",
    });
  }
};

module.exports = authMiddleware;
