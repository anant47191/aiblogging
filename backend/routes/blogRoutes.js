// routes/blogRoutes.js
const express = require("express");
const router = express.Router();
const c = require("../controllers/blogController");

router.post("/generate", c.generate);
router.post("/humanize", c.humanize);
router.post("/regenerate-section", c.regenerate);
router.get("/history", c.history);
router.get("/:id", c.getOne);
router.patch("/:id", c.updateOne);
router.post("/:id/publish", c.publish);

module.exports = router;
