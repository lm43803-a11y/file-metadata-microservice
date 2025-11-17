const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");

const app = express();

// Habilitar CORS (por las pruebas de freeCodeCamp)
app.use(cors());

// Servir archivos estáticos desde /public
app.use(express.static("public"));

// Configuración de multer (subida en memoria, no en disco)
const upload = multer({ storage: multer.memoryStorage() });

// Ruta raíz: muestra el formulario
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// Ruta para analizar el archivo
// IMPORTANTÍSIMO: el nombre del input debe ser "upfile"
app.post("/api/fileanalyse", upload.single("upfile"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }

  const file = req.file;

  // Respuesta con nombre, tipo y tamaño EN BYTES
  res.json({
    name: file.originalname,
    type: file.mimetype,
    size: file.size
  });
});

// Arrancar servidor
const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log("Server is listening on port " + port);
});
