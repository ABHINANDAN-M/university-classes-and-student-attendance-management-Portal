require("dotenv").config();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("./models/User");
const Batch = require("./models/Batch");
const Subject = require("./models/Subject");
const Schedule = require('./models/Schedule');
// const User = require("./models/User");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const ExcelJS = require("exceljs");

const sendMailWithAttachment = require("./mail");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ===========================
   MONGODB CONNECTION
=========================== */

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log("✅ MongoDB Connected"))
    .catch(err => console.log("DB Error:", err));

/* ===========================
   SCHEMAS
=========================== */

// Student Schema
const studentSchema = new mongoose.Schema({
    name: String,
    email: String,
    parentEmail: String,
    batchId: String,
    rollNumber: String,
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Student = mongoose.model("Student", studentSchema);

// Attendance Schema
const attendanceSchema = new mongoose.Schema({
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

const Attendance = mongoose.model("Attendance", attendanceSchema);

/* ===========================
   STUDENT ROUTES
=========================== */

// Get All Students
app.get("/api/students", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// Get Students by Batch
app.get("/api/students/:batchId", async (req, res) => {
    const students = await Student.find({ batchId: req.params.batchId });
    res.json(students);
});

//Authenticate User
app.post("/api/register", async (req, res) => {
  try {
    const { name, email, password, role, parentEmail } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // If student → check approved list
    if (role === "student") {
      const approved = await Student.findOne({ email });
      if (!approved) {
        return res.status(400).json({
          message: "Email not approved by admin"
        });
      }
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role,
      parentEmail
    });

    await newUser.save();

    res.json({ message: "Registration successful" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

//register student by admin

app.post("/api/login", async (req, res) => {
  try {
    const { email, password, role } = req.body;

    const user = await User.findOne({ email, role });

    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect password" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      "SECRET_KEY",
      { expiresIn: "1d" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

//subjects
app.get("/api/batches", async (req, res) => {
  const batches = await Batch.find();
  res.json(batches);
});
//batcehs
app.post("/api/batches", async (req, res) => {
  const batch = new Batch(req.body);
  await batch.save();
  res.json(batch);
});
//Update Batch
app.put("/api/batches/:id", async (req, res) => {
  const updated = await Batch.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});
//delete batch
app.delete("/api/batches/:id", async (req, res) => {
  await Subject.deleteMany({ batchId: req.params.id });
  await Batch.findByIdAndDelete(req.params.id);
  res.json({ message: "Batch deleted" });
});
//Get All Subjects
app.get("/api/subjects", async (req, res) => {
  const subjects = await Subject.find();
  res.json(subjects);
});
//add subject
app.post("/api/subjects", async (req, res) => {
  const subject = new Subject(req.body);
  await subject.save();
  res.json(subject);
});
//Update Subject
app.put("/api/subjects/:id", async (req, res) => {
  const updated = await Subject.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
});
//Delete Subject
app.delete("/api/subjects/:id", async (req, res) => {
  await Subject.findByIdAndDelete(req.params.id);
  res.json({ message: "Subject deleted" });
});

// Add Student
app.post("/api/students", async (req, res) => {
    const student = new Student(req.body);
    await student.save();
    res.json(student);
});

// Delete Student
app.delete("/api/students/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student Deleted" });
});
app.get('/api/schedules', async (req, res) => {
  try {
    const schedules = await Schedule.find();
    res.json(schedules);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
// Add Schedule
app.post('/api/schedules', async (req, res) => {
  try {
    const {
      subjectId,
      teacherId,
      batchId,
      dayOfWeek,
      startTime,
      endTime,
      room,
    } = req.body;

    // Conflict Check (Teacher)
    const conflict = await Schedule.findOne({
      teacherId,
      dayOfWeek,
      $or: [
        { startTime: { $lt: endTime }, endTime: { $gt: startTime } }
      ]
    });

    if (conflict) {
      return res.status(400).json({
        message: 'Schedule conflict! Teacher already has a class at this time.',
      });
    }

    const newSchedule = new Schedule({
      subjectId,
      teacherId,
      batchId,
      dayOfWeek,
      startTime,
      endTime,
      room,
    });

    await newSchedule.save();
    res.status(201).json(newSchedule);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
//update schedule
app.put('/api/schedules/:id', async (req, res) => {
  try {
    const updatedSchedule = await Schedule.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedSchedule);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
//delete schedule
app.delete('/api/schedules/:id', async (req, res) => {
  try {
    await Schedule.findByIdAndDelete(req.params.id);
    res.json({ message: 'Schedule deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
//user details
app.get("/api/users", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
//
app.get("/api/schedules/teacher/:teacherId", async (req, res) => {
  try {
    const schedules = await Schedule.find({
      teacherId: req.params.teacherId,
    });

    res.json(schedules);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
//
app.get("/api/batches", async (req, res) => {
  try {
    const batches = await Batch.find();
    res.json(batches);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
//
app.get("/api/subjects", async (req, res) => {
  try {
    const subjects = await Subject.find();
    res.json(subjects);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
//
app.get("/api/batches", async (req, res) => {
  const batches = await Batch.find();
  res.json(batches);
});


/* ===========================
   ATTENDANCE ROUTE
=========================== */

app.post("/api/attendance", async (req, res) => {
    try {
        const { date, duration, batchId, records } = req.body;

        // Prevent duplicate attendance
        const existing = await Attendance.findOne({ date, batchId });
        if (existing) {
            return res.status(400).json({
                message: "Attendance already taken for this date"
            });
        }

        const attendance = new Attendance({
            date,
            duration,
            batchId,
            records
        });

        await attendance.save();

        // Create uploads folder
        const uploadPath = path.join(__dirname, "uploads");
        if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath);
        }

        const filePath = path.join(uploadPath, `attendance-${date}.xlsx`);

        // Create Excel file
        const workbook = new ExcelJS.Workbook();
        const sheet = workbook.addWorksheet("Attendance");

        sheet.columns = [
            { header: "Name", key: "name", width: 30 },
            { header: "Status", key: "status", width: 15 }
        ];

        records.forEach(record => {
            sheet.addRow({
                name: record.name,
                status: record.status
            });
        });

        await workbook.xlsx.writeFile(filePath);

        // Send Email to Absent Students
       const emailPromises = [];

for (let record of records) {
    const student = await Student.findById(record.studentId);
    if (!student) continue;

    const status = record.status.toLowerCase();
    const subject = "Attendance Notification";

    if (status === "present" && student.email) {
        emailPromises.push(
            sendMailWithAttachment(
                student.email,
                subject,
                `Dear ${student.name}, you were marked PRESENT on ${date}.`,
                filePath
            )
        );
    }

    if (status === "absent" && student.parentEmail) {
        emailPromises.push(
            sendMailWithAttachment(
                student.parentEmail,
                subject,
                `${student.name} was marked ABSENT on ${date}.`,
                filePath
            )
        );
    }

    if (status === "late") {
        if (student.email) {
            emailPromises.push(
                sendMailWithAttachment(
                    student.email,
                    subject,
                    `Dear ${student.name}, you were marked LATE on ${date}.`,
                    filePath
                )
            );
        }

        if (student.parentEmail) {
            emailPromises.push(
                sendMailWithAttachment(
                    student.parentEmail,
                    subject,
                    `${student.name} was marked LATE on ${date}.`,
                    filePath
                )
            );
        }
    }
}

await Promise.all(emailPromises);


        res.json({
            message: "✅ Attendance saved, Excel created & emails sent"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "Server Error" });
    }
});

// Get Attendance by Teacher
app.get("/api/attendance/teacher/:teacherId", async (req, res) => {
  try {
    const { teacherId } = req.params;

    // Find schedules of this teacher
    const schedules = await Schedule.find({ teacherId });

    const batchIds = schedules.map(s => s.batchId);

    // Get attendance of those batches
    const attendance = await Attendance.find({
      batchId: { $in: batchIds }
    });

    // Convert to frontend-friendly format
    const formatted = [];

    attendance.forEach(att => {
      att.records.forEach(record => {
        formatted.push({
          id: att._id,
          date: att.date,
          batchId: att.batchId,
          studentId: record.studentId,
          status: record.status.toLowerCase(),
          method: "manual",
          timestamp: att.createdAt
        });
      });
    });

    res.json(formatted);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/* ===========================
   START SERVER
=========================== */

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
    console.log(`🚀 Server running on http://localhost:${PORT}`)
);
