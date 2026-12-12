// const express = require("express");
// const nodemailer = require("nodemailer");
// const mongoose = require("mongoose");
// const path = require("path");
// const ExcelJS = require("exceljs");

// const app = express();
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// mongoose.connect("mongodb+srv://Abhi:Abhi%402005@cluster0.lm4lpqq.mongodb.net/attendanceDB?retryWrites=true&w=majority")
//     .then(() => console.log("✅ MongoDB Connected"))
//     .catch(err => console.log("DB Error:", err));

// // User schema
// const userSchema = new mongoose.Schema({
//     mail: { type: String, required: true },
//     name: { type: String }
// });
// const User = mongoose.model("User", userSchema);

// let transporter = nodemailer.createTransport({
//     service: "gmail",
//     auth: {
//         user: "jayaprakashmajhi26@gmail.com",
//         pass: "evcfikdrcbaikhlg"
//     }
// });

// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// app.get("/", (req, res) => {
//     res.render("attendance");
// });

// app.post("/markAttendance", async (req, res) => {
//     try {
//         const users = await User.find();
//         if (!users.length) return res.send("No users in DB!");

//         const workbook = new ExcelJS.Workbook();
//         const sheet = workbook.addWorksheet("Attendance");

//         sheet.columns = [
//             { header: "Name", key: "name", width: 30 },
//             { header: "Email", key: "email", width: 30 },
//             { header: "Date", key: "date", width: 20 },
//             { header: "Status", key: "status", width: 15 }
//         ];

//         const today = new Date().toLocaleDateString();
//         users.forEach(u => {
//             sheet.addRow({
//                 name: u.name || "Student",
//                 email: u.mail,
//                 date: today,
//                 status: "Present"
//             });
//         });

//         const filePath = path.join(__dirname, "uploads", "attendance.xlsx");
//         await workbook.xlsx.writeFile(filePath);

//         for (let user of users) {
//             await transporter.sendMail({
//                 from: "jayaprakashmajhi26@gmail.com",
//                 to: user.mail,
//                 subject: "Attendance Record",
//                 text: "Your attendance record for today.",
//                 attachments: [{ filename: "attendance.xlsx", path: filePath }]
//             });
//         }

//         res.send("Your attendance has been recorded! Thank you for your presence in class.");

//     } catch (err) {
//         console.error(err);
//         res.status(500).send("Error recording attendance or sending emails");
//     }
// });

// app.listen(3000, () => console.log("Server running on http://localhost:3000"));


const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

const sendMailWithAttachment = async (to, subject, text, filePath) => {
    try {
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to,
            subject,
            text,
            attachments: [
                {
                    filename: "attendance.xlsx",
                    path: filePath
                }
            ]
        });

        console.log("✅ Email sent to:", to);
    } catch (error) {
        console.log("❌ Email error:", error.message);
    }
};

module.exports = sendMailWithAttachment;
