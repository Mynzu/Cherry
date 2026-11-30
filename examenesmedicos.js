const conexion = require("../conexion");

module.exports = {
    // Registrar examen de salud de una persona en examenes_salud
    guardarEvaluacion(personaId, tipoExamen, estatus, especialista, observaciones = "", usuarioRegistra = null) {
        return new Promise((resolve, reject) => {
            conexion.query(
                `INSERT INTO examenes_salud (persona_id, tipo_examen, estatus, especialista, observaciones, usuario_registra)
                 VALUES (?, ?, ?, ?, ?, ?)`,
                [
                    personaId,
                    (tipoExamen || "").trim(),
                    estatus,
                    (especialista || "").trim(),
                    observaciones || "",
                    usuarioRegistra || null
                ],
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados.insertId);
                }
            );
        });
    },

    // Obtener el historial de exámenes de salud de una persona específica
    obtenerPorPersonaId(personaId) {
        return new Promise((resolve, reject) => {
            conexion.query(
                `SELECT id, persona_id, tipo_examen, estatus, especialista, observaciones, usuario_registra
                 FROM examenes_salud
                 WHERE persona_id = ?
                 ORDER BY id DESC`,
                [personaId],
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados);
                }
            );
        });
    },

    // Obtener todos los exámenes con datos básicos de la persona
    obtener() {
        return new Promise((resolve, reject) => {
            const sql = `
                SELECT
                    e.id,
                    e.persona_id,
                    p.cedula,
                    p.primer_nombre,
                    p.primer_apellido,
                    e.tipo_examen,
                    e.estatus,
                    e.especialista,
                    e.observaciones,
                    e.usuario_registra
                FROM examenes_salud e
                INNER JOIN personas p ON e.persona_id = p.id
                ORDER BY e.id DESC
            `;
            conexion.query(sql, (err, resultados) => {
                if (err) reject(err);
                else resolve(resultados);
            });
        });
    },

    // Obtener un examen específico por su ID
    obtenerPorId(id) {
        return new Promise((resolve, reject) => {
            conexion.query(
                `SELECT id, persona_id, tipo_examen, estatus, especialista, observaciones, usuario_registra
                 FROM examenes_salud
                 WHERE id = ?`,
                [id],
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados[0] || null);
                }
            );
        });
    },

    // Actualizar evaluación de un examen existente
    actualizar(id, tipoExamen, estatus, especialista, observaciones = "") {
        return new Promise((resolve, reject) => {
            conexion.query(
                `UPDATE examenes_salud
                 SET tipo_examen = ?, estatus = ?, especialista = ?, observaciones = ?
                 WHERE id = ?`,
                [
                    (tipoExamen || "").trim(),
                    estatus,
                    (especialista || "").trim(),
                    observaciones || "",
                    id
                ],
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados.affectedRows);
                }
            );
        });
    },

    // Eliminar un examen por su ID
    eliminar(id) {
        return new Promise((resolve, reject) => {
            conexion.query(
                `DELETE FROM examenes_salud WHERE id = ?`,
                [id],
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados.affectedRows);
                }
            );
        });
    }
};