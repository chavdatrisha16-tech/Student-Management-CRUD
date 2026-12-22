require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const Student = require("./models/Student");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/", async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.render("index", { students, message: req.query.message || "" });
  } catch (error) {
    res.status(500).send("Unable to load students. Please check the database connection.");
  }
});

app.get("/students/new", (req, res) => {
  res.render("form", { student: {}, pageTitle: "Add Student", action: "/students" });
});

app.post("/students", async (req, res) => {
  try {
    const { name, email, department, year } = req.body;
    await Student.create({ name, email, department, year });
    res.redirect("/?message=Student%20added%20successfully");
  } catch (error) {
    res.status(400).send("Could not add student. Check that the email is unique and all fields are valid. <a href='/students/new'>Go back</a>");
  }
});

app.get("/students/:id/edit", async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) return res.status(404).send("Student not found.");
    res.render("form", { student, pageTitle: "Edit Student", action: `/students/${student._id}?_method=PUT` });
  } catch (error) {
    res.status(400).send("Invalid student ID.");
  }
});

// HTML forms use POST; this route handles updates.
app.post("/students/:id/update", async (req, res) => {
  try {
    const { name, email, department, year } = req.body;
    await Student.findByIdAndUpdate(
      req.params.id,
      { name, email, department, year },
      { runValidators: true }
    );
    res.redirect("/?message=Student%20updated%20successfully");
  } catch (error) {
    res.status(400).send("Could not update student. Check the entered details.");
  }
});

app.post("/students/:id/delete", async (req, res) => {
  try {
    await Student.findByIdAndDelete(req.params.id);
    res.redirect("/?message=Student%20deleted%20successfully");
  } catch (error) {
    res.status(400).send("Could not delete student.");
  }
});

async function start() {
  if (!process.env.MONGODB_URI) {
    console.error("MONGODB_URI is missing. Create a .env file using .env.example.");
    process.exit(1);
  }
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB connected successfully");
    app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
}
start();
