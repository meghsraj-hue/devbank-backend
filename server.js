const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.json({
    project: "DevBank Microservices",
    service: "Backend API",
    version: "1.0",
    status: "Running Successfully",
    timestamp: new Date()
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "Healthy",
    uptime: process.uptime()
  });
});

app.get("/api/accounts", (req, res) => {
  res.json([
    { id: 1, customer: "John Smith", account: "Savings", balance: 12000 },
    { id: 2, customer: "Emma Watson", account: "Current", balance: 8500 },
    { id: 3, customer: "David Miller", account: "Business", balance: 250000 }
  ]);
});

app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
