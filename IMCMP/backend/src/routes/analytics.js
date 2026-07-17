const router = require("express").Router();
const { Task, WeeklyLog, SkillScore, Evaluation } = require("../models");
const { requireAuth } = require("../middleware/auth");

router.use(requireAuth);

router.get("/summary", async (req, res) => {
  const userId = req.user.id;

  const [weeklyLogs, skills, evaluations, tasks] = await Promise.all([
    WeeklyLog.findAll({ where: { userId }, order: [["createdAt", "ASC"]] }),
    SkillScore.findAll({ where: { userId } }),
    Evaluation.findAll({ where: { userId } }),
    Task.findAll({ where: { assigneeId: userId } }),
  ]);

  const completed = tasks.filter((t) => t.status === "done").length;
  const inProgress = tasks.filter((t) => t.status === "inprogress").length;
  const pending = tasks.filter((t) => t.status === "todo").length;
  const totalHours = weeklyLogs.reduce((sum, w) => sum + w.hoursLogged, 0);
  const overallProgress = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;
  const skillScore = skills.length
    ? Math.round(skills.reduce((s, sk) => s + sk.value, 0) / skills.length)
    : 0;

  res.json({
    stats: {
      tasksCompleted: completed,
      hoursLogged: totalHours,
      overallProgress,
      skillScore,
    },
    weeklyProgress: weeklyLogs.map((w) => ({ week: w.week, tasks: w.tasksCompleted, hours: w.hoursLogged })),
    skills: skills.map((s) => ({ skill: s.skill, value: s.value })),
    radar: evaluations.map((e) => ({ subject: e.category, A: e.score })),
    pie: [
      { name: "Completed", value: completed, color: "#059669" },
      { name: "In Progress", value: inProgress, color: "#1d4ed8" },
      { name: "Pending", value: pending, color: "#f59e0b" },
    ],
    evaluations: evaluations.map((e) => ({ category: e.category, score: e.score })),
  });
});

router.post("/log", async (req, res) => {
  try {
    const { hours, tasks } = req.body;
    if (hours === undefined || tasks === undefined) {
      return res.status(400).json({ error: "hours and tasks are required" });
    }
    
    // Find current week (we can look at current logs or create Wk 7, etc.)
    const userId = req.user.id;
    const count = await WeeklyLog.count({ where: { userId } });
    const currentWeekName = `Wk ${count + 1}`;
    
    const log = await WeeklyLog.create({
      week: currentWeekName,
      hoursLogged: parseInt(hours, 10),
      tasksCompleted: parseInt(tasks, 10),
      userId
    });
    
    res.status(201).json({ log });
  } catch (err) {
    res.status(500).json({ error: "Failed to log weekly update", detail: err.message });
  }
});

module.exports = router;