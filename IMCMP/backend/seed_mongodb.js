const { MongoClient } = require("mongodb");
const bcrypt = require("bcryptjs");

const uri = "mongodb+srv://srakshitha912_db_user:vXdvfKrbm7eR3ZuP@cluster0.aiaubsx.mongodb.net/?retryWrites=true&w=majority";

async function main() {
  const client = new MongoClient(uri);

  try {
    console.log("Connecting to MongoDB Atlas...");
    await client.connect();
    console.log("Connected successfully!");

    const db = client.db("imcmp");

    // Clear existing collections if they exist to allow clean re-runs
    const collections = await db.listCollections().toArray();
    const existingNames = collections.map(c => c.name);
    
    const collectionsToCreate = [
      "users", "tasks", "projects", "courses", "course_progress",
      "assignments", "certificates", "badges", "user_badges",
      "messages", "announcements", "evaluations", "weekly_logs",
      "skill_scores", "attendance"
    ];

    for (const name of collectionsToCreate) {
      if (existingNames.includes(name)) {
        console.log(`Dropping existing collection: ${name}`);
        await db.collection(name).drop();
      }
      console.log(`Creating collection: ${name}`);
      await db.createCollection(name);
    }

    console.log("Hashing password for default users...");
    const hashedPassword = await bcrypt.hash("password123", 10);

    // 1. Seed Users (Super admin, Mentor, Intern etc. Roles)
    console.log("Seeding users...");
    const usersCollection = db.collection("users");
    const usersData = [
      {
        name: "Admin User",
        email: "admin@portal.com",
        passwordHash: hashedPassword,
        role: "admin",
        department: "Management",
        avatarInitials: "AD",
        status: "online",
        createdAt: new Date()
      },
      {
        name: "Mentor User",
        email: "mentor@portal.com",
        passwordHash: hashedPassword,
        role: "mentor",
        department: "Engineering",
        avatarInitials: "ME",
        status: "online",
        createdAt: new Date()
      },
      {
        name: "Arjun Ghosh",
        email: "intern@portal.com",
        passwordHash: hashedPassword,
        role: "intern",
        department: "Backend",
        avatarInitials: "AG",
        status: "online",
        internshipStart: new Date("2026-05-18"),
        internshipEnd: new Date("2026-08-30"),
        createdAt: new Date()
      }
    ];

    const usersResult = await usersCollection.insertMany(usersData);
    const adminId = usersResult.insertedIds[0];
    const mentorId = usersResult.insertedIds[1];
    const internId = usersResult.insertedIds[2];
    console.log(`Seeded ${usersResult.insertedCount} users.`);

    // 2. Seed Tasks (Tasks allocated, status, priorities, deadlines, assignee, tags)
    console.log("Seeding tasks...");
    const tasksCollection = db.collection("tasks");
    const tasksData = [
      {
        title: "Setup Development Environment",
        description: "Install Node.js, SQLite/MongoDB, configure environment variables, and run the backend locally.",
        status: "done",
        priority: "high",
        dueDate: new Date("2026-05-20"),
        tags: ["setup", "backend"],
        assigneeId: internId,
        createdById: mentorId,
        createdAt: new Date()
      },
      {
        title: "Implement Authentication API",
        description: "Create register, login, and profile retrieval endpoints using JWT authentication.",
        status: "inprogress",
        priority: "medium",
        dueDate: new Date("2026-07-05"),
        tags: ["auth", "security"],
        assigneeId: internId,
        createdById: mentorId,
        createdAt: new Date()
      },
      {
        title: "Design Frontend Dashboard",
        description: "Design key dashboard components including charts, progress bars, and recent activity feed.",
        status: "todo",
        priority: "low",
        dueDate: new Date("2026-07-15"),
        tags: ["ui", "dashboard"],
        assigneeId: internId,
        createdById: mentorId,
        createdAt: new Date()
      }
    ];
    const tasksResult = await tasksCollection.insertMany(tasksData);
    console.log(`Seeded ${tasksResult.insertedCount} tasks.`);

    // 3. Seed Projects (Project creation, Sprints, Deliverables, Team allocation)
    console.log("Seeding projects...");
    const projectsCollection = db.collection("projects");
    const projectsData = [
      {
        title: "Intern Portal Revamp",
        description: "Rebuilding the core portal to support MongoDB, LMS tracking, and AI Chatbot integrations.",
        teamAllocation: [internId, mentorId],
        sprints: [
          { name: "Sprint 1: Database Migration", start: new Date("2026-06-25"), end: new Date("2026-07-02"), status: "active" },
          { name: "Sprint 2: LMS and AI Chatbot Integration", start: new Date("2026-07-03"), end: new Date("2026-07-10"), status: "planned" }
        ],
        deliverables: ["Database Seeding Script", "User Dashboard Integration", "RESTful API Migrated"],
        timelineStart: new Date("2026-06-20"),
        timelineEnd: new Date("2026-07-30")
      }
    ];
    const projectsResult = await projectsCollection.insertMany(projectsData);
    console.log(`Seeded ${projectsResult.insertedCount} projects.`);

    // 4. Seed Courses (LMS Modules, Recorded Sessions, Learning Paths)
    console.log("Seeding courses...");
    const coursesCollection = db.collection("courses");
    const coursesData = [
      { title: "Introduction to Node.js & Express", icon: "🟢", color: "#10b981", totalModules: 8, createdAt: new Date() },
      { title: "Advanced React Patterns", icon: "⚛️", color: "#3b82f6", totalModules: 12, createdAt: new Date() },
      { title: "Docker & Containerization", icon: "🐳", color: "#0ea5e9", totalModules: 6, createdAt: new Date() }
    ];
    const coursesResult = await coursesCollection.insertMany(coursesData);
    const course1Id = coursesResult.insertedIds[0];
    const course2Id = coursesResult.insertedIds[1];
    console.log(`Seeded ${coursesResult.insertedCount} courses.`);

    // 5. Seed Course Progress (Module progress, completion tracking)
    console.log("Seeding course progress...");
    const progressCollection = db.collection("course_progress");
    const progressData = [
      { userId: internId, courseId: course1Id, completedModules: 5, updatedAt: new Date() },
      { userId: internId, courseId: course2Id, completedModules: 2, updatedAt: new Date() }
    ];
    await progressCollection.insertMany(progressData);

    // 6. Seed Assignments (LMS Assessments, Quizzes, status, scoring)
    console.log("Seeding assignments...");
    const assignmentsCollection = db.collection("assignments");
    const assignmentsData = [
      { userId: internId, title: "Express Server Setup Quiz", dueDate: new Date("2026-06-01"), status: "submitted", score: 95, createdAt: new Date() },
      { userId: internId, title: "React Context Custom Hooks Lab", dueDate: new Date("2026-07-02"), status: "pending", score: null, createdAt: new Date() }
    ];
    await assignmentsCollection.insertMany(assignmentsData);

    // 7. Seed Certificates (Certification management, unique cert ids)
    console.log("Seeding certificates...");
    const certCollection = db.collection("certificates");
    const certData = [
      { userId: internId, title: "Node.js Basics Masterclass", issuer: "InternPortal Academy", certId: "CERT-ND-100293", issuedAt: new Date("2026-06-15") }
    ];
    await certCollection.insertMany(certData);

    // 8. Seed Badges (Gamification achievements, leaderboards)
    console.log("Seeding badges...");
    const badgesCollection = db.collection("badges");
    const badgesData = [
      { name: "First Task Completed", emoji: "✅", color: "#10b981" },
      { name: "Super Learner", emoji: "📚", color: "#3b82f6" },
      { name: "Code Quality Champion", emoji: "🏆", color: "#f59e0b" }
    ];
    const badgesResult = await badgesCollection.insertMany(badgesData);
    const badge1Id = badgesResult.insertedIds[0];

    // 9. Seed User Badges (Earned achievements mapping)
    console.log("Seeding user badges...");
    const userBadgesCollection = db.collection("user_badges");
    const userBadgesData = [
      { userId: internId, badgeId: badge1Id, earnedAt: new Date() }
    ];
    await userBadgesCollection.insertMany(userBadgesData);

    // 10. Seed Announcements (Portal-wide notifications feed)
    console.log("Seeding announcements...");
    const announcementsCollection = db.collection("announcements");
    const announcementsData = [
      { title: "Sprint Review — Friday 4PM", type: "event", createdAt: new Date() },
      { title: "New LMS module: Advanced React Patterns", type: "learning", createdAt: new Date() },
      { title: "Midterm evaluations open until July 5", type: "alert", createdAt: new Date() }
    ];
    await announcementsCollection.insertMany(announcementsData);

    // 11. Seed Evaluations (Performance evaluations, mentor reviews, soft/tech skills)
    console.log("Seeding evaluations...");
    const evaluationsCollection = db.collection("evaluations");
    const evaluationsData = [
      { userId: internId, category: "Communication", score: 80, createdAt: new Date() },
      { userId: internId, category: "Technical", score: 75, createdAt: new Date() },
      { userId: internId, category: "Problem Solving", score: 85, createdAt: new Date() },
      { userId: internId, category: "Teamwork", score: 90, createdAt: new Date() },
      { userId: internId, category: "Initiative", score: 70, createdAt: new Date() },
      { userId: internId, category: "Delivery", score: 82, createdAt: new Date() }
    ];
    await evaluationsCollection.insertMany(evaluationsData);

    // 12. Seed Weekly Logs (Activity tracking, working hours, timesheets)
    console.log("Seeding weekly logs...");
    const weeklyLogsCollection = db.collection("weekly_logs");
    const weeklyLogsData = [
      { userId: internId, week: "Wk 1", tasksCompleted: 3, hoursLogged: 18 },
      { userId: internId, week: "Wk 2", tasksCompleted: 5, hoursLogged: 22 },
      { userId: internId, week: "Wk 3", tasksCompleted: 4, hoursLogged: 20 },
      { userId: internId, week: "Wk 4", tasksCompleted: 8, hoursLogged: 28 },
      { userId: internId, week: "Wk 5", tasksCompleted: 6, hoursLogged: 24 },
      { userId: internId, week: "Wk 6", tasksCompleted: 9, hoursLogged: 32 }
    ];
    await weeklyLogsCollection.insertMany(weeklyLogsData);

    // 13. Seed Skill Scores (Progress tracking / analytics data)
    console.log("Seeding skill scores...");
    const skillScoresCollection = db.collection("skill_scores");
    const skillScoresData = [
      { userId: internId, skill: "React", value: 78 },
      { userId: internId, skill: "Node.js", value: 65 },
      { userId: internId, skill: "SQL", value: 72 },
      { userId: internId, skill: "Git", value: 88 },
      { userId: internId, skill: "Docker", value: 45 },
      { userId: internId, skill: "Testing", value: 60 }
    ];
    await skillScoresCollection.insertMany(skillScoresData);

    // 14. Seed Attendance (Attendance and activity tracking)
    console.log("Seeding attendance...");
    const attendanceCollection = db.collection("attendance");
    const attendanceData = [
      { userId: internId, date: "2026-06-25", status: "present", checkIn: new Date("2026-06-25T09:00:00Z"), checkOut: new Date("2026-06-25T17:00:00Z"), workingHours: 8 },
      { userId: internId, date: "2026-06-26", status: "present", checkIn: new Date("2026-06-26T09:00:00Z"), checkOut: new Date("2026-06-26T17:30:00Z"), workingHours: 8.5 }
    ];
    await attendanceCollection.insertMany(attendanceData);

    console.log("\nDatabase seeded successfully!");

  } catch (error) {
    console.error("An error occurred during database seeding:", error);
  } finally {
    await client.close();
    console.log("Connection closed.");
  }
}

main();
