const mongoose = require("mongoose");

const BatchSchema = new mongoose.Schema({
  name: String,
  program: String,
  year: Number,
  semester: Number,
  students: {
    type: Array,
    default: []
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Batch", BatchSchema);
