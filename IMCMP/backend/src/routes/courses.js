const router = require("express").Router();
const { Course, CourseProgress, Assignment } = require("../models");
const { requireAuth } = require("../middleware/auth");

router.use(requireAuth);

router.get("/", async (req, res) => {
  const courses = await Course.findAll();
  const progresses = await CourseProgress.findAll({ where: { userId: req.user.id } });
  const byCourse = Object.fromEntries(progresses.map((p) => [p.courseId, p]));

  const result = courses.map((c) => {
    const p = byCourse[c.id];
    const completed = p ? p.completedModules : 0;
    return {
      id: c.id,
      title: c.title,
      icon: c.icon,
      color: c.color,
      modules: c.totalModules,
      completed,
      progress: Math.round((completed / c.totalModules) * 100),
    };
  });
  res.json({ courses: result });
});

router.post("/:id/progress", async (req, res) => {
  const { completedModules } = req.body;
  const [progress] = await CourseProgress.findOrCreate({
    where: { userId: req.user.id, courseId: req.params.id },
    defaults: { completedModules: 0 },
  });
  progress.completedModules = completedModules;
  await progress.save();
  res.json({ progress });
});

router.get("/assignments", async (req, res) => {
  const assignments = await Assignment.findAll({ where: { userId: req.user.id }, order: [["dueDate", "ASC"]] });
  res.json({ assignments });
});

router.post("/assignments/:id/submit", async (req, res) => {
  const assignment = await Assignment.findOne({ where: { id: req.params.id, userId: req.user.id } });
  if (!assignment) return res.status(404).json({ error: "Assignment not found" });
  assignment.status = "submitted";
  await assignment.save();
  res.json({ assignment });
});

module.exports = router;