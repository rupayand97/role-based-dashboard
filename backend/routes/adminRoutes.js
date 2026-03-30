const router = require("express").Router();
const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin");
const auth = require("../middleware/authMiddleware");

// CREATE ADMIN
router.post("/", auth, async (req, res) => {
  if (req.user.role !== "superadmin") {
    return res.status(403).json({ message: "Forbidden" });
  }

  const { name, email, phone, password } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const admin = await Admin.create({
    name,
    email,
    phone,
    password: hashed,
  });

  res.json(admin);
});

// GET ALL ADMINS
router.get("/", auth, async (req, res) => {
  if (req.user.role !== "superadmin") {
    return res.status(403).json({ message: "Forbidden" });
  }

  const admins = await Admin.find();
  res.json(admins);
});

module.exports = router;