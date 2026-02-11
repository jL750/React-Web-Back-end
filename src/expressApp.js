const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const ProduictRoutes = require("./routes/Produits");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/produits", ProduictRoutes);

module.exports = app;
