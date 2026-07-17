const router = require("express").Router();
const { Task, User } = require("../models");
const { requireAuth } = require("../middleware/auth");

router.use(requireAuth);

// GET /api/tasks?scope=mine|all
router.get("/", async (req, res) => {
  const scope = req.query.scope || "all";
  const where = scope === "mine" ? { assigneeId: req.user.id } : {};
  const tasks = await Task.findAll({
    where,
    include: [{ model: User, as: "assignee", attributes: ["id", "name"] }],
    order: [["createdAt", "DESC"]],
  });
  res.json({ tasks });
});

router.post("/", async (req, res) => {
  const { title, description, priority, dueDate, tags, assigneeId } = req.body;
  if (!title) return res.status(400).json({ error: "title is required" });
  const task = await Task.create({
    title,
    description,
    priority: priority || "medium",
    dueDate,
    tags: tags || [],
    assigneeId: assigneeId || req.user.id,
    createdById: req.user.id,
  });
  res.status(201).json({ task });
});

router.patch("/:id", async (req, res) => {
  const task = await Task.findByPk(req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  const { status, title, description, priority, dueDate, tags, assigneeId } = req.body;
  if (status) task.status = status;
  if (title) task.title = title;
  if (description !== undefined) task.description = description;
  if (priority) task.priority = priority;
  if (dueDate) task.dueDate = dueDate;
  if (tags) task.tags = tags;
  if (assigneeId) task.assigneeId = assigneeId;
  await task.save();
  res.json({ task });
});

router.delete("/:id", async (req, res) => {
  const task = await Task.findByPk(req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });
  await task.destroy();
  res.json({ success: true });
});

module.exports = router;