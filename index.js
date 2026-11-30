const express = require("express");
const path = require("path");
const router = express.Router();
const usuariosModel = require("../models/index");

const viewsDir = path.join(__dirname, "../views");

// Vistas principales
router.get("/", (req, res) => {
    res.sendFile(path.join(viewsDir, "index.html"));
});

router.get("/consulta", (req, res) => {
    res.sendFile(path.join(viewsDir, "consulta.html"));
});

router.get("/master", (req, res) => {
    res.sendFile(path.join(viewsDir, "master.html"));
});

router.get("/subregion", (req, res) => {
    res.sendFile(path.join(viewsDir, "subregion.html"));
});

router.get("/vacuna", (req, res) => {
    res.sendFile(path.join(viewsDir, "vacuna.html"));
});

// Login por rol usando Promesas (.then / .catch)
router.post("/login/master", (req, res) => {
    const { usuario, contrasena } = req.body;

    usuariosModel.validarMaster(usuario, contrasena)
        .then((user) => {
            if (!user) {
                return res.status(401).send("Credenciales Master inválidas");
            }
            return res.redirect("/master");
        })
        .catch((err) => {
            console.error(err);
            return res.status(500).send("Error en el servidor");
        });
});

router.post("/login/subregion", (req, res) => {
    const { usuario, codigo_region, contrasena } = req.body;

    usuariosModel.validarSubRegion(usuario, contrasena, codigo_region)
        .then((user) => {
            if (!user) {
                return res.status(401).send("Credenciales de Sub-Región inválidas");
            }
            return res.redirect("/subregion");
        })
        .catch((err) => {
            console.error(err);
            return res.status(500).send("Error en el servidor");
        });
});

router.post("/login/centro", (req, res) => {
    const { usuario, id_centro, contrasena } = req.body;

    usuariosModel.validarCentroMedico(usuario, contrasena, id_centro)
        .then((user) => {
            if (!user) {
                return res.status(401).send("Credenciales de Centro Médico inválidas");
            }
            return res.redirect("/vacuna");
        })
        .catch((err) => {
            console.error(err);
            return res.status(500).send("Error en el servidor");
        });
});

module.exports = router;