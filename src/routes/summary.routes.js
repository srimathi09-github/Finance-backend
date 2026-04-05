const express = require("express");
const router = express.Router();
const { getSummary } = require("../controllers/summary.controller");
const auth = require("../middleware/auth.middleware");

router.get("/", auth, getSummary);

module.exports = router;