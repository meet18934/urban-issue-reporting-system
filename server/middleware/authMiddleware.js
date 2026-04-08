// /* eslint-disable no-unused-vars */
// /* eslint-disable no-undef */
// import jwt from "jsonwebtoken";

// export const protect = (req, res, next) => {
//   let token;

//   if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
//     try {
//       token = req.headers.authorization.split(" ")[1];

//       const decoded = jwt.verify(token, process.env.JWT_SECRET);

//       req.user = decoded; // contains id + role

//       console.log("HEADERS:", req.headers.authorization);

//       next();
//     } catch (error) {
//       console.log(error); // 👈 ADD THIS FOR DEBUG
//       return res.status(401).json({ message: "Not authorized, token failed" });
//     }
//   }

//   if (!token) {
//     return res.status(401).json({ message: "Not authorized, no token" });
//   }
// };

// export const adminOnly = (req, res, next) => {
//   if (req.user && req.user.role === "admin") {
//     next();
//   } else {
//     res.status(403).json({ message: "Admin access only" });
//   }
// };

// export const staffOnly = (req, res, next) => {
//   if (req.user && req.user.role === "staff") {
//     next();
//   } else {
//     res.status(403).json({ message: "Staff access only" });
//   }
// };



import jwt from "jsonwebtoken";

// 🔐 Protect Route
export const protect = (req, res, next) => {
  let token;

  console.log("HEADERS:", req.headers.authorization);

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      console.log("TOKEN:", token);

      // eslint-disable-next-line no-undef
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      console.log("DECODED:", decoded);

      req.user = decoded;

      // eslint-disable-next-line no-undef
      console.log("JWT SECRET:", process.env.JWT_SECRET);

      next();
    } catch (error) {
      console.log("JWT ERROR:", error.message);
      return res.status(401).json({ message: "Not authorized, token failed" });
    }
  }

  if (!token) {
    return res.status(401).json({ message: "Not authorized, no token" });
  }
};

// 👑 Admin Only
export const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    next();
  } else {
    return res.status(403).json({ message: "Admin access only" });
  }
};

// 👨‍🔧 Staff Only
export const staffOnly = (req, res, next) => {
  if (req.user && req.user.role === "staff") {
    next();
  } else {
    return res.status(403).json({ message: "Staff access only" });
  }
};