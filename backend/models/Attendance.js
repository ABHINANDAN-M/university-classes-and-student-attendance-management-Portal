const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema({
  date: String,
  duration: String,
  batchId: String,
  records: [
    {
      studentId: String,
      name: String,
      status: String
    }
  ],
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Attendance", AttendanceSchema);
