const router = require("express").Router();
const Order = require("../models/Order");

// Place order
router.post("/", async (req, res) => {
  try {
    const order = await Order.create({
      items: req.body.items,
      totalAmount: req.body.totalAmount,
      paymentMethod: req.body.paymentMethod,
      paymentStatus: "SUCCESS",
      orderStatus: "Preparing",
      createdAt: new Date()
    });

    res.json(order);
  } catch (err) {
    res.status(500).json({ msg: "Order failed" });
  }
});

// Get order history
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ msg: "Failed to fetch orders" });
  }
});

module.exports = router;
