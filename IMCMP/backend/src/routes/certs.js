const router = require("express").Router();
const { Certificate, Badge, User } = require("../models");
const { requireAuth } = require("../middleware/auth");

router.use(requireAuth);

router.get("/", async (req, res) => {
  const certificates = await Certificate.findAll({ where: { userId: req.user.id }, order: [["issuedAt", "DESC"]] });
  res.json({ certificates });
});

router.get("/badges", async (req, res) => {
  const allBadges = await Badge.findAll();
  const me = await User.findByPk(req.user.id, { include: [Badge] });
  const earnedIds = new Set(me.Badges.map((b) => b.id));
  const badges = allBadges.map((b) => ({
    id: b.id,
    name: b.name,
    emoji: b.emoji,
    color: b.color,
    earned: earnedIds.has(b.id),
  }));
  res.json({ badges });
});

router.post("/", async (req, res) => {
  try {
    const { title } = req.body;
    const certId = "CERT-" + Math.random().toString(36).substring(2, 10).toUpperCase();
    const cert = await Certificate.create({
      title: title || "Internship Completion Certificate",
      certId,
      userId: req.user.id,
      issuer: "InternPortal Academy"
    });
    res.status(201).json({ certificate: cert });
  } catch (err) {
    res.status(500).json({ error: "Failed to generate certificate", detail: err.message });
  }
});

module.exports = router;