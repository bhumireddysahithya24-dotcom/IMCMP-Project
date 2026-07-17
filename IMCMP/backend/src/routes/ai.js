const router = require("express").Router();
const { requireAuth } = require("../middleware/auth");

router.use(requireAuth);

// POST /api/ai/chat  { messages: [{role, content}, ...] }
router.post("/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "messages array is required" });
    }

    if (!process.env.ANTHROPIC_API_KEY) {
      // Provide a smart simulated response for testing
      const lastMessage = messages[messages.length - 1]?.content || "";
      const text = lastMessage.toLowerCase();
      let reply = "Hello! I am your AI Virtual Assistant. How can I help you with your internship today? (Note: To enable full Claude model capabilities, set ANTHROPIC_API_KEY on the backend)";
      
      if (text.includes("react") || text.includes("frontend")) {
        reply = "React is the core UI framework we use in this platform. You can find courses on 'Advanced React Patterns' in the Learning Hub. I recommend starting there to understand components and state management.";
      } else if (text.includes("node") || text.includes("express") || text.includes("backend")) {
        reply = "The backend is built using Node.js, Express, and Sequelize ORM. The routes are separated into modules (tasks, courses, analytics, team) in the `backend/src/routes/` directory.";
      } else if (text.includes("task") || text.includes("kanban") || text.includes("board")) {
        reply = "You can view your assigned tasks on the Task Board tab. You can move tasks between 'To Do', 'In Progress', and 'Done', or create new ones using the 'New task' button.";
      } else if (text.includes("hello") || text.includes("hi ") || text.includes("hey")) {
        reply = `Hi ${req.user.name}! I'm your AI mentor. You are currently logged in as a ${req.user.role} in the ${req.user.department} department. How can I assist you with your tasks or learning modules today?`;
      } else if (text.includes("help") || text.includes("how to")) {
        reply = "I can guide you on: 1) Navigating the portal 2) Updating tasks 3) Reviewing courses 4) Generating your final digital certificate. Ask me anything!";
      } else if (text.includes("certificate") || text.includes("cert")) {
        reply = "Once you complete all courses and tasks (100% overall progress), you will be able to generate and validate your digital certificate in the Certificates tab.";
      } else {
        reply = `Interesting query! In a production environment, I would consult our knowledge base. For now, as a simulator: "You asked about: '${lastMessage}'. Let me know if you want to discuss React patterns, backend structure, or how to generate certificates!"`;
      }
      return res.json({ reply });
    }

    const apiRes = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: process.env.ANTHROPIC_MODEL || "claude-sonnet-4-6",
        max_tokens: 1000,
        system: `You are an AI assistant embedded in an Internship Management Portal. You help interns with technical questions, project guidance, learning resources, career advice, HR policy clarification, and internship-related queries. Be concise, helpful, and encouraging. The current user's name is ${req.user.name} (${req.user.role}, ${req.user.department}).`,
        messages: messages.map((m) => ({ role: m.role, content: m.content })),
      }),
    });

    const data = await apiRes.json();
    if (!apiRes.ok) {
      return res.status(apiRes.status).json({ error: data?.error?.message || "AI request failed" });
    }

    const reply = data.content?.find((c) => c.type === "text")?.text || "Sorry, I couldn't generate a response.";
    res.json({ reply });
  } catch (err) {
    res.status(500).json({ error: "AI assistant error", detail: err.message });
  }
});

module.exports = router;