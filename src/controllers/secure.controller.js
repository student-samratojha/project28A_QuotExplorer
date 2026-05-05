const userModel = require("../db/models/user.model");
const auditModel = require("../db/models/audit.model");
const quotesModel = require("../db/models/quote.model");
const downloadModel = require("../db/models/dowload.model"); // Fixed: Added missing import
async function getAdminDashboard(req, res) {
  try {
    const users = await userModel.find({ role: "user" });
    const quotes = await quotesModel.find();
    const audits = await auditModel
      .find()
      .populate("user")
      .limit(10)
      .sort({ createdAt: -1 });
    res.render("admin", { users, audits,quotes, admin: req.user });
  } catch (err) {
    console.log(err);
    res.send(err);
  }
}

async function getUserDashboard(req, res) {
  try {
    const downloads = await downloadModel.find({ user: req.user._id }).populate(
      "quote"
    );
    res.render("user", { user: req.user, downloads});
  } catch (err) {
    console.log(err);
    res.send(err);
  }
}

async function deleteUser(req, res) {
  try {
    const { id } = req.body; // Fixed: referenced req.body instead of body
    const user = await userModel.findById(id);
    if (!user) {
      await auditModel.create({
        user: req.user._id,
        action: "User not found",
        ip: req.ip,
        method: req.method,
        route: req.originalUrl,
      });
      return res.status(400).json({ message: "User not found" });
    }
    user.isDeleted = true;
    await user.save();
    await auditModel.create({
      user: req.user._id,
      action: "User Deleted",
      ip: req.ip,
      method: req.method,
      route: req.originalUrl,
    });
    res.redirect("/secure/admin?deleted=true");
  } catch (err) {
    console.log(err);
    res.send(err);
  }
}

module.exports = {
  getAdminDashboard,
  getUserDashboard,
  deleteUser,
};
