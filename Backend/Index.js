import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import pool from "./bd.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("frontend"));

const port = process.env.PORT || 3000;

// GET - Obtener usuarios
app.get("/usuarios", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM usuarios");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// espacio para el resto de las rutas CRUED "si no lo pide qitar este comentario" 

app.get("/", (req, res) => {
  res.send("El servidor si jaló");
});

app.listen(port, () => {
  console.log(`Servidor funcionando en http://localhost:${port}`);
});