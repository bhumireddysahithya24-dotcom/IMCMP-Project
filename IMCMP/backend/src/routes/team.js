const router = require("express").Router();
const { User, Message, Announcement } = require("../models");
const { requireAuth } = require("../middleware/auth");

router.use(requireAuth);

router.get("/members", async (req, res) => {
  const members = await User.findAll({
    attributes: ["id", "name", "role", "department", "status", "avatarInitials"],
    order: [["name", "ASC"]],
  });
  res.json({ members });
});

router.get("/messages", async (req, res) => {
  const channel = req.query.channel || "team";
  const messages = await Message.findAll({
    where: { channel },
    include: [{ model: User, as: "author", attributes: ["id", "name", "avatarInitials"] }],
    order: [["createdAt", "ASC"]],
    limit: 100,
  });
  res.json({ messages });
});

router.get("/announcements", async (req, res) => {
  const announcements = await Announcement.findAll({ order: [["createdAt", "DESC"]], limit: 10 });
  res.json({ announcements });
});

router.post("/messages", async (req, res) => {
  try {
    const { channel, content } = req.body;
    if (!content) return res.status(400).json({ error: "content is required" });
    const msg = await Message.create({
      channel: channel || "team",
      content,
      userId: req.user.id
    });
    const messageWithAuthor = await Message.findByPk(msg.id, {
      include: [{ model: User, as: "author", attributes: ["id", "name", "avatarInitials"] }]
    });
    res.status(201).json({ message: messageWithAuthor });
  } catch (err) {
    res.status(500).json({ error: "Failed to create message", detail: err.message });
  }
});

module.exports = router;