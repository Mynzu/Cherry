const conexion = require("../conexion");

module.exports = {

    // Catálogo de vacunas disponibles
    obtenerCatalogoVacunas() {
        return new Promise((resolve, reject) => {
            conexion.query(
                `SELECT id, nombre, dosis_requeridas FROM vacunas ORDER BY id ASC`,
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados);
                }
            );
        });
    },

    // Registrar una dosis aplicada en dosis_aplicadas
    insertar(personaId, vacunaId, dosis, fecha, lote, centroSaludId = null, observaciones = "", usuarioRegistra = null) {
        return new Promise((resolve, reject) => {
            conexion.query(
                `INSERT INTO dosis_aplicadas (persona_id, vacuna_id, dosis, fecha, lote, centro_salud_id, usuario_registra, observaciones)
                 VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    personaId,
                    vacunaId,
                    dosis,
                    fecha,
                    lote || null,
                    centroSaludId || null,
                    usuarioRegistra || null,
                    observaciones || ""
                ],
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados.insertId);
                }
            );
        });
    },

    // Obtener todas las dosis aplicadas con datos de persona, vacuna y centro
    obtener() {
        return new Promise((resolve, reject) => {
            const sql = `
                SELECT
                    d.id,
                    d.persona_id,
                    p.cedula,
                    p.primer_nombre,
                    p.primer_apellido,
                    d.vacuna_id,
                    v.nombre AS vacuna,
                    d.dosis,
                    d.fecha,
                    d.lote,
                    d.centro_salud_id,
                    c.nombre AS centro,
                    d.observaciones
                FROM dosis_aplicadas d
                INNER JOIN personas p ON d.persona_id = p.id
                INNER JOIN vacunas v ON d.vacuna_id = v.id
                LEFT JOIN centros_salud c ON d.centro_salud_id = c.id
                ORDER BY d.id DESC
            `;
            conexion.query(sql, (err, resultados) => {
                if (err) reject(err);
                else resolve(resultados);
            });
        });
    },

    // Obtener dosis aplicadas por persona_id
    obtenerPorPersonaId(personaId) {
        return new Promise((resolve, reject) => {
            const sql = `
                SELECT
                    d.id,
                    d.persona_id,
                    d.vacuna_id,
                    v.nombre AS vacuna,
                    v.dosis_requeridas,
                    d.dosis,
                    d.fecha,
                    d.lote,
                    d.centro_salud_id,
                    c.nombre AS centro,
                    d.observaciones
                FROM dosis_aplicadas d
                INNER JOIN vacunas v ON d.vacuna_id = v.id
                LEFT JOIN centros_salud c ON d.centro_salud_id = c.id
                WHERE d.persona_id = ?
                ORDER BY d.fecha ASC
            `;
            conexion.query(sql, [personaId], (err, resultados) => {
                if (err) reject(err);
                else resolve(resultados);
            });
        });
    },

    // Obtener una dosis aplicada por su id
    obtenerPorId(id) {
        return new Promise((resolve, reject) => {
            conexion.query(
                `SELECT id, persona_id, vacuna_id, dosis, fecha, lote, centro_salud_id, usuario_registra, observaciones
                 FROM dosis_aplicadas
                 WHERE id = ?`,
                [id],
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados[0] || null);
                }
            );
        });
    },

    // Actualizar una dosis aplicada
    actualizar(id, vacunaId, dosis, fecha, lote, centroSaludId = null, observaciones = "") {
        return new Promise((resolve, reject) => {
            conexion.query(
                `UPDATE dosis_aplicadas
                 SET vacuna_id = ?, dosis = ?, fecha = ?, lote = ?, centro_salud_id = ?, observaciones = ?
                 WHERE id = ?`,
                [vacunaId, dosis, fecha, lote || null, centroSaludId || null, observaciones || "", id],
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados.affectedRows);
                }
            );
        });
    },

    // Eliminar una dosis aplicada por su id
    eliminar(id) {
        return new Promise((resolve, reject) => {
            conexion.query(
                `DELETE FROM dosis_aplicadas WHERE id = ?`,
                [id],
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados.affectedRows);
                }
            );
        });
    },

    resolverVacunaId(valorVacuna) {
        return new Promise((resolve, reject) => {
            if (!valorVacuna) return resolve(null);
            const limpio = String(valorVacuna).trim();
            if (/^\d+$/.test(limpio)) {
                return resolve(Number(limpio));
            }
            conexion.query(
                `SELECT id FROM vacunas
                 WHERE UPPER(TRIM(nombre)) = UPPER(TRIM(?))
                    OR UPPER(TRIM(nombre)) LIKE UPPER(CONCAT('%', TRIM(?), '%'))
                 LIMIT 1`,
                [limpio, limpio],
                (err, filas) => {
                    if (err) return reject(err);
                    if (filas && filas.length > 0) return resolve(filas[0].id);

                    conexion.query(
                        `INSERT INTO vacunas (nombre, dosis_requeridas) VALUES (?, 1)`,
                        [limpio],
                        (errIns, resIns) => {
                            if (errIns) return reject(errIns);
                            resolve(resIns.insertId);
                        }
                    );
                }
            );
        });
    },

    resolverCentroId(valorCentro) {
        return new Promise((resolve, reject) => {
            if (!valorCentro || !String(valorCentro).trim()) {
                return conexion.query(
                    `SELECT id FROM centros_salud ORDER BY id ASC LIMIT 1`,
                    (err, filas) => {
                        if (err) return reject(err);
                        resolve(filas && filas.length > 0 ? filas[0].id : null);
                    }
                );
            }
            const limpio = String(valorCentro).trim();
            if (/^\d+$/.test(limpio)) {
                return resolve(Number(limpio));
            }
            conexion.query(
                `SELECT id FROM centros_salud
                 WHERE UPPER(TRIM(id_centro)) = UPPER(TRIM(?))
                    OR UPPER(TRIM(nombre)) = UPPER(TRIM(?))
                    OR UPPER(TRIM(nombre)) LIKE UPPER(CONCAT('%', TRIM(?), '%'))
                 LIMIT 1`,
                [limpio, limpio, limpio],
                (err, filas) => {
                    if (err) return reject(err);
                    if (filas && filas.length > 0) return resolve(filas[0].id);
                    conexion.query(
                        `SELECT id FROM centros_salud ORDER BY id ASC LIMIT 1`,
                        (errFb, filasFb) => {
                            if (errFb) return reject(errFb);
                            resolve(filasFb && filasFb.length > 0 ? filasFb[0].id : null);
                        }
                    );
                }
            );
        });
    },

    async registrarPacienteconVacunas({ paciente, vacunas = [] }) {
        const limpiarCedula = (val) =>
            String(val || "")
                .trim()
                .toUpperCase()
                .replace(/^[VE]-\s*/i, "")
                .replace(/[^0-9A-Z]/g, "");

        const dniLimpio = (paciente.dni || "").trim();
        const cedulaBase = limpiarCedula(dniLimpio);

        let personaId = await new Promise((resolve, reject) => {
            conexion.query(
                `SELECT id FROM personas
                 WHERE REPLACE(REPLACE(REPLACE(UPPER(TRIM(cedula)), '-', ''), '.', ''), ' ', '') IN (?, CONCAT('V', ?), CONCAT('E', ?))
                    OR UPPER(TRIM(cedula)) = UPPER(TRIM(?))
                 LIMIT 1`,
                [cedulaBase, cedulaBase, cedulaBase, dniLimpio],
                (err, rows) => {
                    if (err) return reject(err);
                    resolve(rows && rows.length > 0 ? rows[0].id : null);
                }
            );
        });

        if (!personaId) {
            personaId = await new Promise((resolve, reject) => {
                conexion.query(
                    `INSERT INTO personas (primer_nombre, segundo_nombre, primer_apellido, segundo_apellido, cedula, fecha_nacimiento, genero, parroquia_id)
                     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                    [
                        (paciente.primerNombre || "").trim(),
                        (paciente.segundoNombre || "").trim() || null,
                        (paciente.primerApellido || "").trim(),
                        (paciente.segundoApellido || "").trim() || null,
                        dniLimpio,
                        paciente.fechaNacimiento || null,
                        paciente.genero || "O",
                        paciente.parroquiaId || null
                    ],
                    (err, res) => {
                        if (err) return reject(err);
                        resolve(res.insertId);
                    }
                );
            });
        }

        for (const v of vacunas) {
            const vacunaId = await this.resolverVacunaId(v.vacuna);
            const centroId = await this.resolverCentroId(v.centro);

            await new Promise((resolve, reject) => {
                conexion.query(
                    `INSERT INTO dosis_aplicadas (persona_id, vacuna_id, dosis, fecha, lote, centro_salud_id, observaciones)
                     VALUES (?, ?, ?, ?, ?, ?, ?)`,
                    [
                        personaId,
                        vacunaId,
                        v.dosis,
                        v.fecha,
                        v.lote || null,
                        centroId,
                        v.observaciones || ""
                    ],
                    (err) => {
                        if (err) return reject(err);
                        resolve();
                    }
                );
            });
        }

        return { personaId, totalVacunas: vacunas.length };
    }

};