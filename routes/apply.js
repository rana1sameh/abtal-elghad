const express = require("express");
const router = express.Router();
const Apply = require("../models/Apply");

router.post("/", async (req, res) => {
  try {
    const newApply = new Apply(req.body);
    await newApply.save();

    res.json({ message: "تم حفظ البيانات بنجاح ✅" });
  } catch (err) {
    res.status(500).json({ message: "حصل خطأ ❌" });
  }
});

module.exports = router;
