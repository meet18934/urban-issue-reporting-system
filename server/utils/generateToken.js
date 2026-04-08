import jwt from "jsonwebtoken";

const generateToken = (id, role) => {
  return jwt.sign(
    { id, role },
    // eslint-disable-next-line no-undef
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

export default generateToken;