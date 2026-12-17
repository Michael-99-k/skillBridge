import jwt from "jsonwebtoken";

// Verifies the httpOnly cookie set by loginUser and attaches req.user
export const protect = (req, res, next) => {
  const token = req.cookies?.["skillBridge-online"];
  if (!token) {
    return res.status(401).json({ success: false, message: "Not authenticated" });
  }
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id, role: decoded.role };
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: "Invalid or expired token" });
  }
};

// Role gate — returns 403 for wrong roles (employer/admin hitting portfolio routes)
export const requireRole = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({
      success: false,
      message: "Forbidden: you do not have permission to perform this action",
    });
  }
  next();
};