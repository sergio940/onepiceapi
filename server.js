const express = require("express");
const fs = require("fs");
import cors from 'cors';
app.use(cors());
import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => res.send("Hello World!"));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// Servir archivos estáticos desde /public
app.use(express.static("public"));

// Endpoint de personajes
app.get("/personajes", (req, res) => {
  fs.readFile("data.json", "utf8", (err, data) => {
    if (err) {
      res.status(500).send("Error al leer la base de datos");
    } else {
      res.send(JSON.parse(data));
    }
  });
});

app.listen(PORT, () => {
  console.log(`🌊 API de One Piece lista en http://localhost:${PORT}`);
});
