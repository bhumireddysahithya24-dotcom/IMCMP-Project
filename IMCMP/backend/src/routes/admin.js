const router = require("express").Router();
const bcrypt = require("bcryptjs");
const { User, Task } = require("../models");
const { requireAuth, requireRole } = require("../middleware/auth");

router.use(requireAuth, requireRole("admin", "mentor"));

router.get("/interns", async (req, res) => {
  const interns = await User.findAll({
    where: { role: "intern" },
    include: [{ model: Task, as: "tasks" }],
  });

  const roster = interns.map((u) => {
    const tasks = u.tasks || [];
    const done = tasks.filter((t) => t.status === "done").length;
    const progress = tasks.length ? Math.round((done / tasks.length) * 100) : 0;
    return {
      id: u.id,
      name: u.name,
      department: u.department,
      progress,
      status: progress < 40 ? "warning" : "active",
    };
  });
  res.json({ roster });
});

router.get("/stats", async (req, res) => {
  const [totalInterns, totalMentors, totalUsers] = await Promise.all([
    User.count({ where: { role: "intern" } }),
    User.count({ where: { role: "mentor" } }),
    User.count(),
  ]);
  res.json({
    stats: {
      totalInterns,
      activeMentors: totalMentors,
      totalUsers,
      systemHealth: "99.2%",
    },
  });
});

router.post("/users", requireRole("admin"), async (req, res) => {
  const { name, email, password, role, department } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: "name, email, password required" });
  const existing = await User.findOne({ where: { email } });
  if (existing) return res.status(409).json({ error: "Email already registered" });
  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({
    name,
    email,
    passwordHash,
    role: role || "intern",
    department: department || "General",
    avatarInitials: name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2),
  });
  res.status(201).json({ user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

module.exports = router;