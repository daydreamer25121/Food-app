const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  userId: String,
  items: Array,
  totalAmount: Number,
  paymentMethod: String,
  paymentStatus: String,
  orderStatus: { type: String, default: "Preparing" }
});

module.exports = mongoose.model("Order", orderSchema);
