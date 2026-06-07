const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
const db = new sqlite3.Database("./backend/students.db");

app.use(cors());
app.use(bodyParser.json());

// Create table if not exists
db.run(`CREATE TABLE IF NOT EXISTS students (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT,
  regno TEXT
)`);

// Serve frontend files (index.html etc.)
app.use(express.static(path.join(__dirname, "../frontend")));

// POST route to add student
app.post("/students", (req, res) => {
  const { name, regno } = req.body;
  db.run(
    `INSERT INTO students (name, regno) VALUES (?, ?)`,
    [name, regno],
    function (err) {
      if (err) {
        return res.status(500).json({ message: "Error adding student" });
      }
      res.json({ message: "Student Added Successfully" });
    }
  );
});

// Optional GET route for testing
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
