const express = require('express');
const router = express.Router();

const vacunasModel = require("../models/vacunas");

// Listar todas las dosis aplicadas
router.get('/', function (req, res, next) {
    return vacunasModel
        .obtener()
        .then(dosis => {
            return res.render("vacunas/ver", {
                dosis: dosis
            });
        })
        .catch(err => {
            console.error("Error obteniendo registros de vacunación:", err);
            return res.status(500).send("Error obteniendo registros de vacunación");
        });
});

// Formulario para registrar aplicación de vacuna
router.get('/agregar', function (req, res, next) {
    return vacunasModel
        .obtenerCatalogoVacunas()
        .then(catalogo => {
            return res.render("vacunas/agregar", {
                catalogo: catalogo
            });
        })
        .catch(err => {
            console.error("Error cargando catálogo de vacunas:", err);
            return res.status(500).send("Error cargando catálogo de vacunas");
        });
});

// Insertar nueva dosis aplicada
router.post('/insertar', function (req, res, next) {
    const {
        persona_id,
        vacuna_id,
        dosis,
        fecha,
        lote = null,
        centro_salud_id = null,
        observaciones = "",
        usuario_registra = null
    } = req.body;

    if (!persona_id || !vacuna_id || !dosis || !fecha) {
        return res.status(400).send("Faltan datos obligatorios de la vacunación");
    }

    return vacunasModel
        .insertar(
            persona_id,
            vacuna_id,
            dosis,
            fecha,
            lote,
            centro_salud_id,
            observaciones,
            usuario_registra
        )
        .then(() => {
            return res.redirect("/vacunas");
        })
        .catch(err => {
            console.error("Error registrando la dosis aplicada:", err);
            return res.status(500).send("Error registrando la dosis aplicada");
        });
});

// Registrar paciente y múltiples vacunas desde vacuna.html
router.post('/registrar-multiple', function (req, res) {
    const { paciente, vacunas } = req.body || {};
    if (!paciente || !paciente.dni || !Array.isArray(vacunas) || vacunas.length === 0) {
        return res.status(400).json({ ok: false, error: "Faltan datos del paciente o las vacunas." });
    }

    return vacunasModel
        .registrarPacienteconVacunas({ paciente, vacunas })
        .then((resultado) => {
            return res.status(201).json({
                ok: true,
                ...resultado,
                message: `Registro guardado en la base de datos (${resultado.totalVacunas} vacuna(s)).`
            });
        })
        .catch((err) => {
            console.error("Error en /registrar-multiple:", err);
            return res.status(500).json({ ok: false, error: "Error guardando en la base de datos." });
        });
});

// Ver dosis aplicadas de una persona específica
router.get('/persona/:personaId', function (req, res, next) {
    return vacunasModel
        .obtenerPorPersonaId(req.params.personaId)
        .then(dosis => {
            return res.render("vacunas/por_persona", {
                dosis: dosis,
                personaId: req.params.personaId
            });
        })
        .catch(err => {
            console.error("Error obteniendo vacunas de la persona:", err);
            return res.status(500).send("Error obteniendo vacunas de la persona");
        });
});

// Cargar vista de edición de dosis (incluye catálogo por si cambia de vacuna)
router.get('/editar/:id', function (req, res, next) {
    return vacunasModel
        .obtenerPorId(req.params.id)
        .then(registro => {
            if (!registro) {
                return res.status(404).send("No existe el registro de dosis con ese ID");
            }
            return vacunasModel
                .obtenerCatalogoVacunas()
                .then(catalogo => {
                    return res.render("vacunas/editar", {
                        registro: registro,
                        catalogo: catalogo
                    });
                });
        })
        .catch(err => {
            console.error("Error obteniendo el registro de dosis:", err);
            return res.status(500).send("Error obteniendo el registro de dosis");
        });
});

// Actualizar dosis aplicada
router.post('/actualizar', function (req, res, next) {
    const {
        id,
        vacuna_id,
        dosis,
        fecha,
        lote = null,
        centro_salud_id = null,
        observaciones = ""
    } = req.body;

    if (!id || !vacuna_id || !dosis || !fecha) {
        return res.status(400).send("No hay suficientes datos para actualizar");
    }

    return vacunasModel
        .actualizar(id, vacuna_id, dosis, fecha, lote, centro_salud_id, observaciones)
        .then(filasAfectadas => {
            if (!filasAfectadas) {
                return res.status(404).send("No se encontró la dosis a actualizar");
            }
            return res.redirect("/vacunas");
        })
        .catch(err => {
            console.error("Error actualizando la dosis aplicada:", err);
            return res.status(500).send("Error actualizando la dosis aplicada");
        });
});

// Eliminar registro de dosis aplicada
router.get('/eliminar/:id', function (req, res, next) {
    return vacunasModel
        .eliminar(req.params.id)
        .then(filasAfectadas => {
            if (!filasAfectadas) {
                return res.status(404).send("No se encontró el registro a eliminar");
            }
            return res.redirect("/vacunas");
        })
        .catch(err => {
            console.error("Error eliminando el registro de dosis:", err);
            return res.status(500).send("Error eliminando el registro de dosis");
        });
});

module.exports = router;