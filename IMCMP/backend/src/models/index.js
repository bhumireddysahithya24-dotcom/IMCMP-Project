const { DataTypes } = require("sequelize");
const sequelize = require("../db");

const User = sequelize.define("User", {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false, unique: true },
  passwordHash: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM("admin", "mentor", "teamlead", "intern"), defaultValue: "intern" },
  department: { type: DataTypes.STRING, defaultValue: "General" },
  status: { type: DataTypes.ENUM("online", "away", "offline"), defaultValue: "offline" },
  avatarInitials: { type: DataTypes.STRING, defaultValue: "U" },
  internshipStart: { type: DataTypes.DATEONLY },
  internshipEnd: { type: DataTypes.DATEONLY },
});

const Task = sequelize.define("Task", {
  title: { type: DataTypes.STRING, allowNull: false },
  description: { type: DataTypes.TEXT, defaultValue: "" },
  status: { type: DataTypes.ENUM("todo", "inprogress", "done"), defaultValue: "todo" },
  priority: { type: DataTypes.ENUM("low", "medium", "high"), defaultValue: "medium" },
  dueDate: { type: DataTypes.DATEONLY },
  tags: {
    type: DataTypes.TEXT,
    defaultValue: "[]",
    get() {
      const raw = this.getDataValue("tags");
      try { return JSON.parse(raw || "[]"); } catch { return []; }
    },
    set(val) {
      this.setDataValue("tags", JSON.stringify(Array.isArray(val) ? val : []));
    },
  },
});

const Course = sequelize.define("Course", {
  title: { type: DataTypes.STRING, allowNull: false },
  icon: { type: DataTypes.STRING, defaultValue: "📘" },
  color: { type: DataTypes.STRING, defaultValue: "#1d4ed8" },
  totalModules: { type: DataTypes.INTEGER, defaultValue: 10 },
});

const CourseProgress = sequelize.define("CourseProgress", {
  completedModules: { type: DataTypes.INTEGER, defaultValue: 0 },
});

const Assignment = sequelize.define("Assignment", {
  title: { type: DataTypes.STRING, allowNull: false },
  dueDate: { type: DataTypes.DATEONLY },
  status: { type: DataTypes.ENUM("not_started", "pending", "submitted"), defaultValue: "not_started" },
  score: { type: DataTypes.INTEGER, allowNull: true },
});

const Certificate = sequelize.define("Certificate", {
  title: { type: DataTypes.STRING, allowNull: false },
  issuer: { type: DataTypes.STRING, defaultValue: "InternPortal Academy" },
  certId: { type: DataTypes.STRING, allowNull: false, unique: true },
  issuedAt: { type: DataTypes.DATEONLY, defaultValue: DataTypes.NOW },
});

const Badge = sequelize.define("Badge", {
  name: { type: DataTypes.STRING, allowNull: false, unique: true },
  emoji: { type: DataTypes.STRING, defaultValue: "🏅" },
  color: { type: DataTypes.STRING, defaultValue: "#3b82f6" },
});

const UserBadge = sequelize.define("UserBadge", {
  earnedAt: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
});

const Message = sequelize.define("Message", {
  channel: { type: DataTypes.STRING, defaultValue: "team" },
  content: { type: DataTypes.TEXT, allowNull: false },
});

const Announcement = sequelize.define("Announcement", {
  title: { type: DataTypes.STRING, allowNull: false },
  type: { type: DataTypes.ENUM("event", "learning", "alert"), defaultValue: "event" },
});

const Evaluation = sequelize.define("Evaluation", {
  category: { type: DataTypes.STRING, allowNull: false },
  score: { type: DataTypes.INTEGER, allowNull: false },
});

const WeeklyLog = sequelize.define("WeeklyLog", {
  week: { type: DataTypes.STRING, allowNull: false },
  tasksCompleted: { type: DataTypes.INTEGER, defaultValue: 0 },
  hoursLogged: { type: DataTypes.INTEGER, defaultValue: 0 },
});

const SkillScore = sequelize.define("SkillScore", {
  skill: { type: DataTypes.STRING, allowNull: false },
  value: { type: DataTypes.INTEGER, defaultValue: 0 },
});

// Associations
User.hasMany(Task, { foreignKey: "assigneeId", as: "tasks" });
Task.belongsTo(User, { foreignKey: "assigneeId", as: "assignee" });
Task.belongsTo(User, { foreignKey: "createdById", as: "creator" });

User.hasMany(CourseProgress, { foreignKey: "userId" });
Course.hasMany(CourseProgress, { foreignKey: "courseId" });
CourseProgress.belongsTo(User, { foreignKey: "userId" });
CourseProgress.belongsTo(Course, { foreignKey: "courseId" });

User.hasMany(Assignment, { foreignKey: "userId" });
Assignment.belongsTo(User, { foreignKey: "userId" });

User.hasMany(Certificate, { foreignKey: "userId" });
Certificate.belongsTo(User, { foreignKey: "userId" });

User.belongsToMany(Badge, { through: UserBadge, foreignKey: "userId" });
Badge.belongsToMany(User, { through: UserBadge, foreignKey: "badgeId" });

User.hasMany(Message, { foreignKey: "userId", as: "messages" });
Message.belongsTo(User, { foreignKey: "userId", as: "author" });

User.hasMany(Evaluation, { foreignKey: "userId" });
Evaluation.belongsTo(User, { foreignKey: "userId" });

User.hasMany(WeeklyLog, { foreignKey: "userId" });
WeeklyLog.belongsTo(User, { foreignKey: "userId" });

User.hasMany(SkillScore, { foreignKey: "userId" });
SkillScore.belongsTo(User, { foreignKey: "userId" });

module.exports = {
  sequelize,
  User,
  Task,
  Course,
  CourseProgress,
  Assignment,
  Certificate,
  Badge,
  UserBadge,
  Message,
  Announcement,
  Evaluation,
  WeeklyLog,
  SkillScore,
};