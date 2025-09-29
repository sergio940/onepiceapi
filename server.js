const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;
import cors from 'cors';
app.use(cors());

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
