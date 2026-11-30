const express = require("express");
const path = require("path");
const app = express();

const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Motor de vistas EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Sirve archivos estáticos (CSS, imágenes, etc.)
app.use("/public", express.static(path.join(__dirname, "public")));
app.use(express.static(path.join(__dirname, "public")));
app.use(express.static(path.join(__dirname, "views")));

// Rutas del sistema
const indexRoutes = require("./routes/index");
const usuariosRoutes = require("./routes/usuarios");
const vacunasRoutes = require("./routes/vacunas");
const personasRoutes = require("./routes/personas");
const examenesMedicosRoutes = require("./routes/examenesmedicos");
const bitacoraRoutes = require("./routes/bitacora");

app.use("/", indexRoutes);
app.use("/usuarios", usuariosRoutes);
app.use("/vacunas", vacunasRoutes);
app.use("/personas", personasRoutes);
app.use("/examenes-medicos", examenesMedicosRoutes);
app.use("/bitacora", bitacoraRoutes);

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});