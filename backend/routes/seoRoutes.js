// routes/seoRoutes.js
const express = require("express");
const router = express.Router();
const { analyze } = require("../controllers/seoController");

router.post("/analyze", analyze);

module.exports = router;
