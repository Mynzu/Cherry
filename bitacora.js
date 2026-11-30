const express = require('express');
const router = express.Router();

const bitacoraModel = require("../models/bitacora");

const pideJson = (req) => {
    const accept = req.headers.accept || "";
    return accept.includes("application/json") || req.xhr;
};

// Ver todos los registros de la bitácora
router.get('/', function (req, res, next) {
    return bitacoraModel
        .obtener()
        .then(registros => {
            if (pideJson(req)) {
                return res.json(registros);
            }
            return res.render("bitacora/ver", {
                registros: registros
            });
        })
        .catch(err => {
            console.error("Error obteniendo la bitácora:", err);
            if (pideJson(req)) {
                return res.status(500).json({ error: "Error obteniendo la bitácora" });
            }
            return res.status(500).send("Error obteniendo la bitácora");
        });
});

// Insertar un nuevo registro en la bitácora
router.post('/insertar', function (req, res, next) {
    const { usuario_id = null, usuario_nombre, accion, fecha = null } = req.body;

    if (!usuario_nombre || !accion) {
        if (pideJson(req)) {
            return res.status(400).json({ error: "Faltan datos para registrar en bitácora" });
        }
        return res.status(400).send("Faltan datos para registrar en bitácora");
    }

    return bitacoraModel
        .insertar(usuario_id, usuario_nombre, accion, fecha)
        .then(idInsertado => {
            if (pideJson(req)) {
                return res.status(201).json({ ok: true, id: idInsertado });
            }
            return res.redirect("/bitacora");
        })
        .catch(err => {
            console.error("Error registrando en bitácora:", err);
            if (pideJson(req)) {
                return res.status(500).json({ error: "Error registrando en bitácora" });
            }
            return res.status(500).send("Error registrando en bitácora");
        });
});

module.exports = router;