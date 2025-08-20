import jwt from "jsonwebtoken";
import UserAuth from "../models/Authmodels.js"; // ✅ Make sure the file extension is included if using ES modules

// Middleware to check if user is authenticated
export const isAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token provided" });
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await UserAuth.findById(decoded.id).select("-password"); // ✅ Use correct variable: UserAuth

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user; // ✅ attach user object
    next();
  } catch (error) {
    console.error("Auth Error:", error);
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
