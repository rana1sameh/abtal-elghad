const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");

const router = express.Router();

/* ================= REGISTER ================= */
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const exists = await User.findOne({ email });
    if (exists) {
      return res.json({ message: "الإيميل مستخدم بالفعل" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      role
    });

    await user.save();

    res.json({ message: "تم إنشاء الحساب بنجاح ✅" });
  } catch (err) {
    res.json({ message: "حصل خطأ، حاول تاني" });
  }
});

/* ================= LOGIN ================= */
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ message: "الإيميل غير موجود" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.json({ message: "كلمة المرور غير صحيحة" });
    }

    res.json({ message: "تم تسجيل الدخول بنجاح ✅" });
  } catch (err) {
    res.json({ message: "حصل خطأ، حاول تاني" });
  }
});

module.exports = router;
