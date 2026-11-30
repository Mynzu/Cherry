const express = require('express');
const router = express.Router();

const examenesMedicosModel = require("../models/examenesmedicos");

const pideJson = (req) => {
    const accept = req.headers.accept || "";
    const contentType = req.headers["content-type"] || "";
    return accept.includes("application/json") || contentType.includes("application/json") || req.xhr;
};

// Listar todos los exámenes médicos registrados
router.get('/', function (req, res, next) {
    return examenesMedicosModel
        .obtener()
        .then(examenes => {
            return res.render("examenes_medicos/ver", {
                examenes: examenes
            });
        })
        .catch(err => {
            console.error("Error obteniendo exámenes médicos:", err);
            return res.status(500).send("Error obteniendo exámenes médicos");
        });
});

// Formulario para registrar una evaluación médica
router.get('/agregar', function (req, res, next) {
    return res.render("examenes_medicos/agregar", {
        personaId: req.query.persona_id || ""
    });
});

// Registrar examen de salud
router.post('/insertar', function (req, res, next) {
    const {
        persona_id,
        tipo_examen,
        estatus,
        especialista,
        observaciones = "",
        usuario_registra = null
    } = req.body;

    if (!persona_id || !tipo_examen || !estatus || !especialista) {
        return res.status(400).send("Faltan datos obligatorios del examen médico");
    }

    if (!['apto', 'no_apto'].includes(estatus)) {
        return res.status(400).send("El estatus debe ser 'apto' o 'no_apto'");
    }
return examenesMedicosModel
        .guardarEvaluacion(
            persona_id,
            tipo_examen,
            estatus,
            especialista,
            observaciones,
            usuario_registra
        )
        .then((idInsertado) => {
            if (pideJson(req)) {
                return res.status(201).json({ ok: true, id: idInsertado });
            }
            return res.redirect("/examenes-medicos");
        })
        .catch(err => {
            console.error("Error guardando evaluación médica:", err);
            if (pideJson(req)) {
                return res.status(500).json({ ok: false, error: "Error guardando evaluación médica" });
            }
            return res.status(500).send("Error guardando evaluación médica");
        });
});

// Historial de exámenes por persona
router.get('/persona/:personaId', function (req, res, next) {
    return examenesMedicosModel
        .obtenerPorPersonaId(req.params.personaId)
        .then(examenes => {
            return res.render("examenes_medicos/por_persona", {
                examenes: examenes,
                personaId: req.params.personaId
            });
        })
        .catch(err => {
            console.error("Error obteniendo exámenes de la persona:", err);
            return res.status(500).send("Error obteniendo exámenes de la persona");
        });
});

// Cargar formulario para editar un examen
router.get('/editar/:id', function (req, res, next) {
    return examenesMedicosModel
        .obtenerPorId(req.params.id)
        .then(examen => {
            if (!examen) {
                return res.status(404).send("No existe el examen médico con ese ID");
            }
            return res.render("examenes_medicos/editar", {
                examen: examen
            });
        })
        .catch(err => {
            console.error("Error obteniendo examen médico por ID:", err);
            return res.status(500).send("Error obteniendo el examen médico");
        });
});

// Actualizar evaluación médica
router.post('/actualizar', function (req, res, next) {
    const {
        id,
        tipo_examen,
        estatus,
        especialista,
        observaciones = ""
    } = req.body;

    if (!id || !tipo_examen || !estatus || !especialista) {
        return res.status(400).send("Faltan datos para actualizar el examen médico");
    }

    if (!['apto', 'no_apto'].includes(estatus)) {
        return res.status(400).send("El estatus debe ser 'apto' o 'no_apto'");
    }

    return examenesMedicosModel
        .actualizar(id, tipo_examen, estatus, especialista, observaciones)
        .then(filasAfectadas => {
            if (!filasAfectadas) {
                return res.status(404).send("No se encontró el examen médico a actualizar");
            }
            return res.redirect("/examenes-medicos");
        })
        .catch(err => {
            console.error("Error actualizando examen médico:", err);
            return res.status(500).send("Error actualizando el examen médico");
        });
});

// Eliminar examen médico
router.get('/eliminar/:id', function (req, res, next) {
    return examenesMedicosModel
        .eliminar(req.params.id)
        .then(filasAfectadas => {
            if (!filasAfectadas) {
                return res.status(404).send("No se encontró el examen médico a eliminar");
            }
            return res.redirect("/examenes-medicos");
        })
        .catch(err => {
            console.error("Error eliminando examen médico:", err);
            return res.status(500).send("Error eliminando el examen médico");
        });
});

module.exports = router;