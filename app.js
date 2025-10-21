// app.js
// Simple demo app for security code review

const express = require('express');
const app = express();
const port = 3000;

// ❌ Example of unsafe code (deliberately for review practice)
app.get('/user', (req, res) => {
  const username = req.query.username; // no validation
  res.send(`Hello ${username}`); // XSS risk
});

// ❌ Hardcoded secret (security risk)
const API_KEY = "12345-SECRET-KEY";

// ✅ Safe endpoint
app.get('/status', (req, res) => {
  res.json({ status: "OK", time: new Date() });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
