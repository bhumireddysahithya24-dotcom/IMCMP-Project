require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const { sequelize } = require("./src/models");

const app = express();
const PORT = process.env.PORT || 3000;

// JWT defaults for local/dev when no .env is provided.
// NOTE: for production you should always set a strong JWT_SECRET.
if (!process.env.JWT_SECRET) {
  console.warn('[dev] JWT_SECRET is not set; using a weak default. Set JWT_SECRET in .env for production.');
  process.env.JWT_SECRET = 'dev-weak-jwt-secret-change-me';
}
if (!process.env.JWT_EXPIRES_IN) {
  process.env.JWT_EXPIRES_IN = '7d';
}


app.use(cors());
app.use(express.json());

// Import routes
const authRoutes = require("./src/routes/auth");
const taskRoutes = require("./src/routes/tasks");
const adminRoutes = require("./src/routes/admin");
const aiRoutes = require("./src/routes/ai");
const certRoutes = require("./src/routes/certs");
const courseRoutes = require("./src/routes/courses");
const analyticsRoutes = require("./src/routes/analytics");
const teamRoutes = require("./src/routes/team");

// Mount API routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/certs", certRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/analytics", analyticsRoutes);
app.use("/api/team", teamRoutes);

// Seed database on startup if empty
async function seedDatabase() {
  const { User, Course, Badge, Announcement, WeeklyLog, SkillScore, Evaluation } = require("./src/models");
  const bcrypt = require("bcryptjs");

  // Check if we have any users
  const userCount = await User.count();
  if (userCount === 0) {
    console.log("Seeding default data...");
    const hashed = await bcrypt.hash("password123", 10);
    
    // Create admin, mentor, intern
    const admin = await User.create({
      name: "Admin User",
      email: "admin@portal.com",
      passwordHash: hashed,
      role: "admin",
      department: "Management",
      avatarInitials: "AD",
      status: "online"
    });

    const mentor = await User.create({
      name: "Mentor User",
      email: "mentor@portal.com",
      passwordHash: hashed,
      role: "mentor",
      department: "Engineering",
      avatarInitials: "ME",
      status: "online"
    });

    const intern = await User.create({
      name: "Arjun Ghosh",
      email: "intern@portal.com",
      passwordHash: hashed,
      role: "intern",
      department: "Backend",
      avatarInitials: "AG",
      status: "online",
      internshipStart: "2026-05-18",
      internshipEnd: "2026-08-30"
    });

    // Create courses
    await Course.bulkCreate([
      { title: "Introduction to Node.js & Express", icon: "🟢", color: "#10b981", totalModules: 8 },
      { title: "Advanced React Patterns", icon: "⚛️", color: "#3b82f6", totalModules: 12 },
      { title: "Docker & Containerization", icon: "🐳", color: "#0ea5e9", totalModules: 6 },
    ]);

    // Create badges
    await Badge.bulkCreate([
      { name: "First Task Completed", emoji: "✅", color: "#10b981" },
      { name: "Super Learner", emoji: "📚", color: "#3b82f6" },
      { name: "Code Quality Champion", emoji: "🏆", color: "#f59e0b" },
    ]);

    // Create announcements
    await Announcement.bulkCreate([
      { title: "Sprint Review — Friday 4PM", type: "event" },
      { title: "New LMS module: Advanced React Patterns", type: "learning" },
      { title: "Midterm evaluations open until July 5", type: "alert" }
    ]);

    // Create logs & scores for intern
    await WeeklyLog.bulkCreate([
      { week: "Wk 1", tasksCompleted: 3, hoursLogged: 18, userId: intern.id },
      { week: "Wk 2", tasksCompleted: 5, hoursLogged: 22, userId: intern.id },
      { week: "Wk 3", tasksCompleted: 4, hoursLogged: 20, userId: intern.id },
      { week: "Wk 4", tasksCompleted: 8, hoursLogged: 28, userId: intern.id },
      { week: "Wk 5", tasksCompleted: 6, hoursLogged: 24, userId: intern.id },
      { week: "Wk 6", tasksCompleted: 9, hoursLogged: 32, userId: intern.id },
    ]);

    await SkillScore.bulkCreate([
      { skill: "React", value: 78, userId: intern.id },
      { skill: "Node.js", value: 65, userId: intern.id },
      { skill: "SQL", value: 72, userId: intern.id },
      { skill: "Git", value: 88, userId: intern.id },
      { skill: "Docker", value: 45, userId: intern.id },
      { skill: "Testing", value: 60, userId: intern.id },
    ]);

    await Evaluation.bulkCreate([
      { category: "Communication", score: 80, userId: intern.id },
      { category: "Technical", score: 75, userId: intern.id },
      { category: "Problem Solving", score: 85, userId: intern.id },
      { category: "Teamwork", score: 90, userId: intern.id },
      { category: "Initiative", score: 70, userId: intern.id },
      { category: "Delivery", score: 82, userId: intern.id },
    ]);

    console.log("Seeding completed successfully.");
  }
}

// Start Server
sequelize.sync().then(async () => {
  await seedDatabase();
  app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
  });
}).catch(err => {
  console.error("Database initialization failed:", err);
});
