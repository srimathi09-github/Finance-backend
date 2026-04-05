const Record = require("../models/record.model");

// ✅ CREATE RECORD
const createRecord = async (req, res) => {
  try {
    const { amount, type, category, notes } = req.body;

    if (!amount || !type || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const record = await Record.create({
      amount,
      type,
      category,
      notes,
      user: req.user.id,
    });

    res.status(201).json(record);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ GET RECORDS (WITH FILTER)
const getRecords = async (req, res) => {
  try {
    const { type, category } = req.query;

    let filter = { user: req.user.id };

    if (type) filter.type = type;
    if (category) filter.category = category;

    const records = await Record.find(filter).sort({ createdAt: -1 });

    res.json(records);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✏️ UPDATE RECORD
const updateRecord = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);

    if (!record) {
      return res.status(400).json({ message: "Record not found" });
    }

    // 🔐 Check ownership
    if (record.user.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const updatedRecord = await Record.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedRecord);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteRecord = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id);

    if (!record) {
      return res.status(404).json({ message: "Record not found" });
    }

    // ✅ Prevent crash
    if (!record.user) {
      return res.status(400).json({ message: "Record has no user" });
    }

    // 🔐 Ownership check
    if (record.user.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await record.deleteOne();

    res.json({ message: "Record deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ EXPORT
module.exports = {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
};