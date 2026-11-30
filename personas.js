const express = require('express');
const router = express.Router();

const personasModel = require("../models/personas");

const pideJson = (req) => {
    const accept = req.headers.accept || "";
    const contentType = req.headers["content-type"] || "";
    return accept.includes("application/json") || contentType.includes("application/json") || req.xhr;
};

router.get('/', function (req, res, next) {
    return personasModel
        .obtener()
        .then(personas => {
            if (pideJson(req)) {
                return res.json(personas);
            }
            return res.render("personas/ver", {
                personas: personas
            });
        })
        .catch(err => {
            console.error("Error obteniendo personas:", err);
            return res.status(500).send("Error obteniendo Personas");
        });
});

router.get('/agregar', function (req, res, next) {
    return res.render("personas/agregar");
});

router.post('/insertar', function (req, res, next) {
    const {
        primer_nombre,
        segundo_nombre = "",
        primer_apellido,
        segundo_apellido = "",
        cedula,
        fecha_nacimiento,
        genero,
        parroquia_id = null
    } = req.body;

    if (!primer_nombre || !primer_apellido || !cedula || !fecha_nacimiento || !genero) {
        return res.status(400).send("Faltan datos obligatorios de la persona");
    }

    return personasModel
        .insertar(
            primer_nombre,
            segundo_nombre,
            primer_apellido,
            segundo_apellido,
            cedula,
            fecha_nacimiento,
            genero,
            parroquia_id
        )
        .then(() => {
            return res.redirect("/personas");
        })
        .catch(err => {
            console.error("Error registrando persona:", err);
            return res.status(500).send("Error Registrando Persona");
        });
});

router.get('/eliminar/:id', function (req, res, next) {
    return personasModel
        .eliminar(req.params.id)
        .then(filasAfectadas => {
            if (!filasAfectadas) {
                return res.status(404).send("No existe Persona con ese id");
            }
            return res.redirect("/personas");
        })
        .catch(err => {
            console.error("Error eliminando persona:", err);
            return res.status(500).send("Error eliminando Persona");
        });
});

router.get('/editar/:id', function (req, res, next) {
    return personasModel
        .obtenerPorId(req.params.id)
        .then(persona => {
            if (!persona) {
                return res.status(404).send("No existe Persona con ese id");
            }
            return res.render("personas/editar", {
                persona: persona
            });
        })
        .catch(err => {
            console.error("Error obteniendo persona por id:", err);
            return res.status(500).send("Error obteniendo Persona");
        });
});

router.post('/actualizar', function (req, res, next) {
    const {
        id,
        primer_nombre,
        segundo_nombre = "",
        primer_apellido,
        segundo_apellido = "",
        cedula,
        fecha_nacimiento,
        genero,
        parroquia_id = null
    } = req.body;

    if (!id || !primer_nombre || !primer_apellido || !cedula || !fecha_nacimiento || !genero) {
        return res.status(400).send("No hay suficientes datos para actualizar");
    }

    return personasModel
        .actualizar(
            id,
            primer_nombre,
            segundo_nombre,
            primer_apellido,
            segundo_apellido,
            cedula,
            fecha_nacimiento,
            genero,
            parroquia_id
        )
        .then(filasAfectadas => {
            if (!filasAfectadas) {
                return res.status(404).send("No se encontró la persona a actualizar");
            }
            return res.redirect("/personas");
        })
        .catch(err => {
            console.error("Error actualizando persona:", err);
            return res.status(500).send("Error actualizando Persona");
        });
});

router.post('/consultar-expediente', function (req, res, next) {
    const {
        primer_nombre = "",
        segundo_nombre = "",
        primer_apellido = "",
        segundo_apellido = "",
        cedula
    } = req.body || {};

    if (!cedula || !String(cedula).trim()) {
        if (pideJson(req)) {
            return res.status(400).json({ ok: false, mensaje: "Falta la cédula para consultar el expediente." });
        }
        return res.status(400).send("Falta la cédula para consultar el expediente");
    }

    return personasModel
        .consultarExpedientePaciente(
            primer_nombre,
            segundo_nombre,
            primer_apellido,
            segundo_apellido,
            cedula
        )
        .then(expediente => {
            if (!expediente) {
                if (pideJson(req)) {
                    return res.status(404).json({
                        ok: false,
                        mensaje: `No se encontró expediente con los datos proporcionados para la cédula <strong>${cedula}</strong>.`
                    });
                }
                return res.status(404).send("No se encontró expediente con los datos proporcionados");
            }

            if (pideJson(req)) {
                return res.json({
                    ok: true,
                    expediente: expediente
                });
            }

            return res.render("personas/expediente", {
                expediente: expediente
            });
        })
        .catch(err => {
            console.error("Error consultando expediente clínico:", err);
            if (pideJson(req)) {
                return res.status(500).json({ ok: false, mensaje: "Error consultando el expediente clínico." });
            }
            return res.status(500).send("Error consultando el expediente clínico");
        });
});

module.exports = router;