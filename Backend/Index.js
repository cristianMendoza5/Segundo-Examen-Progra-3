//npm i express ejs nodemon dotenv cors mysql2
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


app.get("/usuarios", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM usuarios");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// test de conexión a la base de datos
app.get("/test-db", async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT 1 as test");

    res.json({
      success: true,
      message: "Conexión a la base de datos exitosa",
      data: rows
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al conectar a la base de datos",
      error: error.message
    });
  }
});


app.listen(port, () => {
  console.log(`Servidor jala en http://localhost:${port}`);
});