const jwt = require("jsonwebtoken");

const verifyTokenAndUser = (req, res, next) => {
  const token = req.headers["x-auth-token"];

  !token && res.status(401).json("No token provided");

  const decoded = jwt.verify(token, process.env.ACCESS_KEY);
  req.user = decoded;
  next();
};

const verifyTokenAndAdmin = (req, res, next) => {
  const token = req.headers["x-auth-token"];
  !token && res.status(401).json("No token provided");
  const decoded = jwt.verify(token, process.env.ACCESS_KEY);
  if (decoded.role === "admin") {
    req.user = decoded;
    next();
  } else {
    res.status(401).json("you are not authorized");
  }
};

module.exports = { verifyTokenAndUser, verifyTokenAndAdmin };
