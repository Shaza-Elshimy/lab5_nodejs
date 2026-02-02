import jwt from "jsonwebtoken";

export const tokenVerify = (req, res, next) => {
  const token = req.headers.token;

  if (!token) {
    return res.status(401).json({ msg: "unauthorized" });
  }

  jwt.verify(token, "app", (err, decoded) => {
    if (err) {
      return res.status(401).json({ msg: "invalid token" });
    }

    req.user = decoded; 
    next();
  });
};