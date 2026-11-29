import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { pool } from "./db.js";
dotenv.config();
const app = express();
const port = process.env.PORT || 3001;

const allowedOrigins = ["http://localhost:5173", "https://mi-sitio.com"];
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Origen no permitido por CORS"));
      }
    },
  }),
);

app.use(express.json());
//get .- consultar y devolver datos
//post.- crear un nuevo registro
//patch.- actualizar un registro existente
//delete.- eliminar un registro existente
app.get("/", async (req, res) =>
  res.json({
    message:
      "Bienvenido al backend de mi motoservicio para conectarse al frontend de la app",
  }),
);

app.get("/api/categorias", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, nombre FROM categorias ORDER BY id",
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Error al consultar categorias",
    });
  }
});

app.put("/api/categorias/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre } = req.body;
    const result = await pool.query(
      "UPDATE categorias SET nombre = $1 WHERE id = $2 RETURNING id, nombre",
      [nombre, id],
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Error al modificar categoria",
    });
  }
});

app.get("/api/clientes", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, nombre, apellido_paterno, apellido_materno, telefono, direccion, correo FROM clientes ORDER BY id",
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Error al consultar clientes",
    });
  }
});

app.put("/api/clientes/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const {
      nombre,
      apellido_paterno,
      apellido_materno,
      telefono,
      direccion,
      correo,
    } = req.body;
    const result = await pool.query(
      "UPDATE clientes SET nombre = $1, apellido_paterno = $2, apellido_materno = $3, telefono = $4, direccion = $5, correo = $6 WHERE id = $7 RETURNING id, nombre, apellido_paterno, apellido_materno, telefono, direccion, correo",
      [
        nombre,
        apellido_paterno,
        apellido_materno,
        telefono,
        direccion,
        correo,
        id,
      ],
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Error al modificar cliente",
    });
  }
});

app.get("/api/pedidos", async (req, res) => {
  res.json("api de get pedidos");
});

app.post("/api/pedidos", async (req, res) => {
  res.json("api de post pedidos");
});

app.put("/api/pedidos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { fecha, nombre, estatus } = req.body;
    const result = await pool.query(
      "UPDATE pedidos SET fecha = $1, nombre = $2, estatus = $3 WHERE id = $4 RETURNING id, fecha, nombre, estatus",
      [fecha, nombre, estatus, id],
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Error al modificar pedido",
    });
  }
});

app.patch("/api/pedidos/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { estatus } = req.body;
    const result = await pool.query(
      "UPDATE pedidos SET estatus = $1 WHERE id = $2 RETURNING id, fecha, nombre, estatus",
      [estatus || "Cancelado", id],
    );
    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Error al cancelar pedido",
    });
  }
});

app.listen(port, () => {
  console.log(`Backend disponible en http://localhost:${port}`);
});