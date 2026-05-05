const axios = require("axios");
const auditModel = require("../db/models/audit.model");
const quoteModel = require("../db/models/quote.model");
const downloadModel = require("../db/models/dowload.model"); // Fixed: Added missing import
async function getQuotes(req, res) {
  try {
    const quotes = await quoteModel.find();
    res.render("quotes", { quotes });
  } catch (err) {
    console.log(err);
    res.send(err);
  }
}

async function addQuote(req, res) {
  try {
    const response = await axios.get("https://zenquotes.io/api/random");

    const quoteData = response.data[0];

    const newQuote = await quoteModel.create({
      quote: quoteData.q,
      author: quoteData.a,
    });

    // 👉 Audit log (optional but pro touch 🔥)
    await auditModel.create({
      action: "QUOTE_ADDED",
      user: req.user._id,
      ip: req.ip,
      route: req.originalUrl,
      method: req.method,
      quote: newQuote._id,
    });

    res.redirect("/secure/admin?added=true");
  } catch (err) {
    console.log(err);
    res.send("Error adding quote");
  }
}

async function deleteQuote(req, res) {
  try {
    const { id } = req.body;

    // 👉 quote delete
    const deletedQuote = await quoteModel.findById(id);

    if (!deletedQuote) {
      await auditModel.create({
        action: "QUOTE_NOT_FOUND",
        ip: req.ip,
        method: req.method,
        route: req.originalUrl,
        user: req.user._id,
      });
      return res.redirect("/secure/admin?deleted=false");
    }
    deletedQuote.isDeleted = true;
    await deletedQuote.save();

    // 👉 Audit log
    await auditModel.create({
      action: "QUOTE_DELETED",
      user: req.user._id,
      quote: id,
    });

    res.redirect("/secure/admin?deleted=true");
  } catch (err) {
    console.log(err);
    res.redirect("/secure/admin?deleted=false");
  }
}
async function downloadQuote(req, res) {
  try {
    const { id } = req.body;
    const quote = await quoteModel.findById(id);
    if (!quote) {
      await auditModel.create({
        action: "QUOTE_NOT_FOUND",
        ip: req.ip,
        route: req.originalUrl,
        method: req.method,
        user: req.user._id,
      });
      return res.redirect("/secure/user?download=false");
    }
    const download = await downloadModel.findOne({
      user: req.user._id,
      quote: id,
    });
    if (download) {
      await auditModel.create({
        action: "QUOTE_ALREADY_DOWNLOADED",
        ip: req.ip,
        route: req.originalUrl,
        method: req.method,
        user: req.user._id,
      });

      return res.redirect("/secure/user?download=false");
    }

    quote.downloads++;
    await quote.save();
    await downloadModel.create({
      user: req.user._id,
      quote: id,
    });

    await auditModel.create({
      action: "QUOTE_DOWNLOADED",
      user: req.user._id,
      route: req.originalUrl,
      method: req.method,
      ip:req.ip
    });
    res.redirect("/secure/user?download=true");
  } catch (err) {
    console.log(err);
    res.redirect("/secure/user?download=false");
  }
}

async function removeDownload(req, res) {
  try {
    const { id } = req.params;
    const deleted = await downloadModel.findOneAndDelete({ _id: id, user: req.user._id });
    
    if (deleted) {
      await auditModel.create({
        action: "DOWNLOAD_REMOVED",
        user: req.user._id,
        ip: req.ip,
        route: req.originalUrl,
        method: req.method,
      });
    }
    
    res.redirect("/secure/user?removed=true");
  } catch (err) {
    console.log(err);
    res.redirect("/secure/user?removed=false");
  }
}

module.exports = {
  getQuotes,
  addQuote,
  downloadQuote,
  deleteQuote,
  removeDownload,
};
