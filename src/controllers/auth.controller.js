const userModel = require("../db/models/user.model");
const auditModel = require("../db/models/audit.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// ✅ Audit Log
async function auditLog(req, user, action) {
  try {
    await auditModel.create({
      user: user?._id || req.user?._id || null,
      action,
      ip: req.ip,
      method: req.method,
      route: req.originalUrl,
    });
  } catch (err) {
    console.log(err);
  }
}

// ✅ Tokens
function generateAccessToken(user) {
  return jwt.sign(
    { _id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );
}

function generateRefreshToken(user) {
  return jwt.sign(
    { _id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
}

// ✅ Views
async function register(req, res) {
  res.render("register");
}

async function login(req, res) {
  res.render("login");
}

// ✅ Register
async function postRegister(req, res) {
  try {
    const { name, email, password } = req.body;

    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      await auditLog(req, null, "Register Failed - User Exists");
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
      name,
      email,
      password: hashedPassword,
      role: "user", // default role
    });

    await auditLog(req, newUser, "Register Successful");

    res.redirect("/auth/login?register=true");

  } catch (err) {
    console.log(err);
  }
}

// ✅ Login
async function postLogin(req, res) {
  try {
    const { login, password } = req.body;

    const user = await userModel.findOne({ email: login });
    if (!user) {
      await auditLog(req, null, "Login Failed - User Not Found");
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      await auditLog(req, user, "Login Failed - Wrong Password");
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // 👉 Cookie me save
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      maxAge: 15 * 60 * 1000,
    });

    await auditLog(req, user, "Login Successful");

    res.redirect(`/secure/${user.role}`);

  } catch (err) {
    console.log(err);
    res.send(err);
  }
}

// ✅ Logout
async function logout(req, res) {
  try {
    res.clearCookie("refreshToken");
    res.clearCookie("accessToken");

    await auditLog(req, req.user, "Logout Successful");

    res.redirect("/auth/login?logout=true");

  } catch (err) {
    console.log(err);
  }
}
module.exports = {
  register,
  login,
  postRegister,
  postLogin,
  logout,
  generateAccessToken,
  generateRefreshToken,
  auditLog,
};