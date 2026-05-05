const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const quoteSchema = new Schema(
  {
    quote: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    downloads: {
      type: Number,
      default: 0,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    image: {
      type: String,
      default: "https://wallpaperaccess.com/full/7312029.jpg",
    },
  },
  {
    timestamps: true,
  },
);
module.exports = mongoose.model("Quote", quoteSchema);
