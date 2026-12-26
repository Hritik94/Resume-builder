import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {
try {
let token;

const authorization = req.headers.authorization;

if (authorization && authorization.startsWith("Bearer ")) {
  token = authorization.split(" ")[1];
}

if (!token) {
  return res.status(401).json({
    success: false,
    message: "Not authorized. Please log in.",
  });
}

const decoded = jwt.verify(token, process.env.JWT_SECRET);

const user = await User.findById(decoded.userId);

if (!user) {
  return res.status(401).json({
    success: false,
    message: "User account not found.",
  });
}

req.user = {
  id: user._id.toString(),
  name: user.name,
  email: user.email,
};

next();

} catch (error) {
return res.status(401).json({
success: false,
message: "Invalid or expired token.",
});
}
};

export default protect;
