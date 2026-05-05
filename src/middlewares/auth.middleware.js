const jwt = require("jsonwebtoken");
const userModel = require("../db/models/user.model");

async function isLoggedIn(req, res, next) {
  try {
    const token = req.cookies.accessToken;

    if (!token) {
      return res.redirect("/auth/login");
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await userModel.findById(decoded._id);
    if (!user) {
      return res.redirect("/auth/login");
    }

    req.user = user;
    next();
  } catch (err) {
    console.log(err);
    return res.redirect("/auth/login");
  }
}
function isAdmin(req, res, next) {
  if (req.user.role !== "admin") {
    return res.send("Access Denied ❌");
  }
  next();
}

module.exports = {
  isLoggedIn,
  isAdmin,
};
