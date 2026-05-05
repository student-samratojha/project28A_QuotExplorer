const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const downloadSchema = Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    quote: {
      type: Schema.Types.ObjectId,
      ref: "Quote",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);
module.exports = mongoose.model("Download", downloadSchema);
