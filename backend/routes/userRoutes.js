const router = require("express").Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const auth = require("../middleware/authMiddleware");

// CREATE USER
router.post("/", auth, async (req, res) => {
  const currentUser = req.user;

  if (currentUser.role === "user") {
    return res.status(403).json({ message: "Forbidden" });
  }

  const { name, email, phone, password, adminId } = req.body;

  const hashed = await bcrypt.hash(password, 10);

  const newUser = await User.create({
    name,
    email,
    phone,
    password: hashed,
    adminId:
      currentUser.role === "admin"
        ? currentUser.id
        : adminId,
  });

  res.json(newUser);
});

// GET USERS
router.get("/", auth, async (req, res) => {
  const currentUser = req.user;

  let users;

  if (currentUser.role === "admin") {
    users = await User.find({ adminId: currentUser.id });
  } else if (currentUser.role === "superadmin") {
    users = await User.find();
  } else {
    return res.status(403).json({ message: "Forbidden" });
  }

  res.json(users);
});

module.exports = router;