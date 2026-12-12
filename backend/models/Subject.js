const mongoose = require("mongoose");

const SubjectSchema = new mongoose.Schema({
  name: String,
  code: String,
  credits: Number,
  batchId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Batch"
  }
});

module.exports = mongoose.model("Subject", SubjectSchema);
