const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());

const db = mysql.createConnection({
  host: "mysql",
  user: "root",
  password: "root",
  database: "app_db",
});

db.connect(err => {
  if (err) console.error("MySQL error:", err);
  else console.log("Connected to MySQL");
});

app.get("/", (req, res) => {
  res.json({ message: "Backend running with Docker" });
});

app.get("/users", (req, res) => {
  db.query("SELECT 1 AS test", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.listen(3000, () => {
  console.log("Backend running on port 3000");
});
