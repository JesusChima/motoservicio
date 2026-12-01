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

// Función auxiliar para validar que el ID sea un entero positivo
function parseValidId(rawId) {
  const id = Number(rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  return id;
}

app.get("/", async (req, res) =>
  res.json({
    message:
      "Bienvenido al backend de mi motoservicio para conectarse al frontend de la app",
  }),
);

// --- CATEGORÍAS ---
app.get("/api/categorias", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, nombre FROM categorias ORDER BY id",
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al consultar categorias" });
  }
});

app.put("/api/categorias/:id", async (req, res) => {
  try {
    const id = parseValidId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: "id inválido" });
    }

    const { nombre } = req.body;
    if (typeof nombre !== "string" || nombre.trim() === "") {
      return res.status(400).json({ error: "El nombre es obligatorio" });
    }

    const result = await pool.query(
      "UPDATE categorias SET nombre = $1 WHERE id = $2 RETURNING id, nombre",
      [nombre.trim(), id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "No encontrado" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al modificar categoria" });
  }
});

// --- CLIENTES ---
app.get("/api/clientes", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, nombre, apellido_paterno, apellido_materno, telefono, direccion, correo FROM clientes ORDER BY id",
    );
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al consultar clientes" });
  }
});

app.put("/api/clientes/:id", async (req, res) => {
  try {
    const id = parseValidId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: "id inválido" });
    }

    const {
      nombre,
      apellido_paterno,
      apellido_materno,
      telefono,
      direccion,
      correo,
    } = req.body;

    if (
      typeof nombre !== "string" ||
      nombre.trim() === "" ||
      typeof apellido_paterno !== "string" ||
      apellido_paterno.trim() === ""
    ) {
      return res
        .status(400)
        .json({ error: "nombre y apellido_paterno son obligatorios" });
    }

    const result = await pool.query(
      "UPDATE clientes SET nombre = $1, apellido_paterno = $2, apellido_materno = $3, telefono = $4, direccion = $5, correo = $6 WHERE id = $7 RETURNING id, nombre, apellido_paterno, apellido_materno, telefono, direccion, correo",
      [
        nombre.trim(),
        apellido_paterno.trim(),
        apellido_materno || null,
        telefono || null,
        direccion || null,
        correo || null,
        id,
      ],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "No encontrado" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al modificar cliente" });
  }
});

// --- PEDIDOS ---
app.get("/api/pedidos", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT
        p.id,
        p.categoria_id,
        c.nombre AS categoria,
        p.repartidor_id,
        p.cliente_id,
        cl.nombre AS nombre,
        p.estado_id,
        e.nombre AS estado,
        p.precio::float AS precio,
        p.descripcion,
        p.direccion_origen,
        p.direccion_destino AS direccion,
        p.duracion_min,
        p.distancia_km,
        p.creado_en
      FROM pedidos p
      JOIN categorias c ON p.categoria_id = c.id
      JOIN clientes cl ON p.cliente_id = cl.id
      JOIN estados e ON p.estado_id = e.id
      ORDER BY p.id DESC
    `);
    res.json(result.rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al consultar pedidos" });
  }
});

app.post("/api/pedidos", async (req, res) => {
  res.json("api de post pedidos");
});

app.put("/api/pedidos/:id", async (req, res) => {
  try {
    const id = parseValidId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: "id inválido" });
    }

    const {
      cliente_id,
      categoria_id,
      repartidor_id,
      estado_id,
      precio,
      descripcion,
      direccion_origen,
      direccion_destino,
      duracion_min,
      distancia_km,
      origen_lat,
      origen_lng,
      destino_lat,
      destino_lng,
    } = req.body;

    // Validar campos obligatorios (NOT NULL en motoservicio.sql)
    if (
      !Number.isInteger(Number(cliente_id)) ||
      !Number.isInteger(Number(categoria_id)) ||
      !Number.isInteger(Number(repartidor_id)) ||
      !Number.isInteger(Number(estado_id)) ||
      precio === undefined ||
      precio === null ||
      Number.isNaN(Number(precio))
    ) {
      return res.status(400).json({
        error:
          "cliente_id, categoria_id, repartidor_id, estado_id y precio son obligatorios",
      });
    }

    if (Number(precio) < 0) {
      return res.status(400).json({ error: "El precio no puede ser negativo" });
    }

    const result = await pool.query(
      `UPDATE pedidos
       SET cliente_id = $1,
           categoria_id = $2,
           repartidor_id = $3,
           estado_id = $4,
           precio = $5,
           descripcion = $6,
           direccion_origen = $7,
           direccion_destino = $8,
           duracion_min = $9,
           distancia_km = $10,
           origen_lat = $11,
           origen_lng = $12,
           destino_lat = $13,
           destino_lng = $14
       WHERE id = $15
       RETURNING *`,
      [
        Number(cliente_id),
        Number(categoria_id),
        Number(repartidor_id),
        Number(estado_id),
        Number(precio),
        descripcion ?? null,
        direccion_origen ?? null,
        direccion_destino ?? null,
        duracion_min ?? null,
        distancia_km ?? null,
        origen_lat ?? null,
        origen_lng ?? null,
        destino_lat ?? null,
        destino_lng ?? null,
        id,
      ],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "No encontrado" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    if (error.code === "23503") {
      return res.status(400).json({
        error:
          "Algún id relacionado (cliente, categoría, repartidor o estado) no existe",
      });
    }
    res.status(500).json({ error: "Error al modificar pedido" });
  }
});

app.patch("/api/pedidos/:id/cancelar", async (req, res) => {
  try {
    const id = parseValidId(req.params.id);
    if (!id) {
      return res.status(400).json({ error: "id inválido" });
    }

    const result = await pool.query(
      "UPDATE pedidos SET estado_id = (SELECT id FROM estados WHERE nombre = 'Cancelado') WHERE id = $1 RETURNING *",
      [id],
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "No encontrado" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al cancelar pedido" });
  }
});

app.listen(port, () => {
  console.log(`Backend disponible en http://localhost:${port}`);
});