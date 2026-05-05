const mongoose = require("mongoose");
const mongoUri = process.env.MONGO_URI;
async function connect() {
  try {
    await mongoose.connect(mongoUri);
    console.log("connected to mongodb");
  } catch (err) {
    console.log(err);
  }
}
module.exports = connect;
