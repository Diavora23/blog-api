const db = require("../db");

const getUsers = (req, res) => {
  const users = db.prepare("SELECT * FROM users").all();
  res.json(users);
};

const createUser = (req, res) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ message: "Name and email are required" });
  }

  try {
    const result = db
      .prepare("INSERT INTO users (name, email) VALUES (?, ?)")
      .run(name, email);
    res.status(201).json({ id: Number(result.lastInsertRowid), name, email });
  } catch (err) {
    res.status(409).json({ message: "Email already exists" });
  }
};

module.exports = { getUsers, createUser };