const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware");

const {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
} = require("../controllers/record.controller");

// CREATE
router.post("/", authMiddleware, createRecord);

// GET ALL
router.get("/", authMiddleware, getRecords);

// UPDATE
router.put("/:id", authMiddleware, updateRecord);

// DELETE
router.delete("/:id", authMiddleware, deleteRecord);

module.exports = router;