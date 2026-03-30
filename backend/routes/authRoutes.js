const router = require("express").Router();
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Admin = require("../models/Admin");
const generateToken = require("../utils/generateToken");

router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  let account =
    (await User.findOne({ email })) ||
    (await Admin.findOne({ email }));

  if (!account)
    return res.status(404).json({ message: "User not found" });

  const isMatch = await bcrypt.compare(password, account.password);

  if (!isMatch)
    return res.status(401).json({ message: "Invalid credentials" });

  const token = generateToken({
    id: account._id,
    role: account.role,
  });

  res.json({ token, role: account.role });
});

module.exports = router;