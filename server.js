const express = require("express");
const path = require("path");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// In-memory storage for messages
let messages = [];

app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;
  messages.push({ name, email, message, date: new Date() });
  res.json({ success: true, msg: "Message received!" });
});

app.get("/messages", (req, res) => {
  res.json(messages);
});

app.listen(3000, () => console.log("Server running on http://localhost:3000"));
