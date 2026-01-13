const router = require("express").Router();
const Food = require("../models/Food");

router.get("/", async (req, res) => {
  res.json(await Food.find());
});

router.post("/", async (req, res) => {
  await Food.create(req.body);
  res.json({ msg: "Food added" });
});

module.exports = router;
