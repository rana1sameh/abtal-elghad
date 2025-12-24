const express = require("express");
const router = express.Router();
const Talent = require("../models/Talent");

router.post("/", async (req, res) => {
  try {
    const talent = new Talent(req.body);
    await talent.save();
    res.json({ message: "تم حفظ الموهبة بنجاح ✅" });
  } catch (err) {
    res.status(500).json({ message: "حدث خطأ ❌" });
  }
});

module.exports = router;
