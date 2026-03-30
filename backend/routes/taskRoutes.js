const router = require("express").Router();
const Task = require("../models/Task");
const auth = require("../middleware/authMiddleware");

// CREATE TASK
router.post("/", auth, async (req, res) => {
  if (req.user.role !== "user") {
    return res.status(403).json({ message: "Only users allowed" });
  }

  const task = await Task.create({
    ...req.body,
    userId: req.user.id,
  });

  res.json(task);
});

// GET TASKS
router.get("/", auth, async (req, res) => {
  if (req.user.role !== "user") {
    return res.status(403).json({ message: "Only users allowed" });
  }

  const tasks = await Task.find({ userId: req.user.id });
  res.json(tasks);
});

module.exports = router;