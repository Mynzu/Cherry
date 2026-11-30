const conexion = require("../conexion");

module.exports = {

    // Consultar datos del ciudadano + vacunas aplicadas desde dosis_aplicadas y vacunas
consultarExpedientePaciente(primerNombre, segundoNombre, primerApellido, segundoApellido, cedula) {
        return new Promise((resolve, reject) => {
            const limpiarCedula = (val) =>
                String(val || "")
                    .trim()
                    .toUpperCase()
                    .replace(/^[VE]-\s*/i, "")
                    .replace(/[^0-9A-Z]/g, "");

            const cedulaLimpia = limpiarCedula(cedula);
            const pNombre = String(primerNombre || "").trim().toUpperCase();
            const sNombre = String(segundoNombre || "").trim().toUpperCase();
            const pApellido = String(primerApellido || "").trim().toUpperCase();
            const sApellido = String(segundoApellido || "").trim().toUpperCase();

            const sqlPersona = `
                SELECT id, primer_nombre, segundo_nombre, primer_apellido, segundo_apellido, cedula, fecha_nacimiento, genero, parroquia_id
                FROM personas
                WHERE REPLACE(REPLACE(REPLACE(UPPER(TRIM(cedula)), '-', ''), '.', ''), ' ', '') IN (?, CONCAT('V', ?), CONCAT('E', ?))
                   OR UPPER(TRIM(cedula)) = UPPER(TRIM(?))
            `;

            conexion.query(
                sqlPersona,
                [cedulaLimpia, cedulaLimpia, cedulaLimpia, String(cedula || "").trim()],
                (err, resultados) => {
                    if (err) return reject(err);
                    if (!resultados || resultados.length === 0) return resolve(null);

                    // Prioriza coincidencia de nombre y apellido si vienen en la consulta
                    const persona =
                        resultados.find((p) => {
                            const matchPN = !pNombre || String(p.primer_nombre || "").trim().toUpperCase() === pNombre;
                            const matchPA = !pApellido || String(p.primer_apellido || "").trim().toUpperCase() === pApellido;
                            const matchSN = !sNombre || String(p.segundo_nombre || "").trim().toUpperCase() === sNombre;
                            const matchSA = !sApellido || String(p.segundo_apellido || "").trim().toUpperCase() === sApellido;
                            return matchPN && matchPA && matchSN && matchSA;
                        }) || resultados[0];

                    const sqlVacunas = `
                        SELECT d.id, v.nombre AS vacuna, v.dosis_requeridas, d.dosis, d.fecha, d.lote, c.nombre AS centro_salud, d.observaciones
                        FROM dosis_aplicadas d
                        INNER JOIN vacunas v ON d.vacuna_id = v.id
                        LEFT JOIN centros_salud c ON d.centro_salud_id = c.id
                        WHERE d.persona_id = ?
                        ORDER BY d.fecha ASC
                    `;

                    conexion.query(sqlVacunas, [persona.id], (errVacunas, vacunas) => {
                        if (errVacunas) return reject(errVacunas);
                        persona.vacunas = vacunas;
                        resolve(persona);
                    });
                }
            );
        });
    },
    
    insertar(primerNombre, segundoNombre, primerApellido, segundoApellido, cedula, fechaNacimiento, genero, parroquiaId = null) {
        return new Promise((resolve, reject) => {
            conexion.query(
                `INSERT INTO personas (primer_nombre, segundo_nombre, primer_apellido, segundo_apellido, cedula, fecha_nacimiento, genero, parroquia_id) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
                [
                    (primerNombre || "").trim(),
                    (segundoNombre || "").trim() || null,
                    (primerApellido || "").trim(),
                    (segundoApellido || "").trim() || null,
                    (cedula || "").trim(),
                    fechaNacimiento,
                    genero,
                    parroquiaId || null
                ],
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados.insertId);
                }
            );
        });
    },

    obtener() {
        return new Promise((resolve, reject) => {
            conexion.query(
                `SELECT id, primer_nombre, segundo_nombre, primer_apellido, segundo_apellido, cedula, fecha_nacimiento, genero, parroquia_id FROM personas ORDER BY id ASC`,
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados);
                }
            );
        });
    },

    obtenerPorCedula(cedula) {
        return new Promise((resolve, reject) => {
            conexion.query(
                `SELECT id, primer_nombre, segundo_nombre, primer_apellido, segundo_apellido, cedula, fecha_nacimiento, genero, parroquia_id FROM personas WHERE cedula = ?`,
                [(cedula || "").trim()],
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados[0] || null);
                }
            );
        });
    },

    obtenerPorId(id) {
        return new Promise((resolve, reject) => {
            conexion.query(
                `SELECT id, primer_nombre, segundo_nombre, primer_apellido, segundo_apellido, cedula, fecha_nacimiento, genero, parroquia_id FROM personas WHERE id = ?`,
                [id],
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados[0] || null);
                }
            );
        });
    },

    actualizar(id, primerNombre, segundoNombre, primerApellido, segundoApellido, cedula, fechaNacimiento, genero, parroquiaId = null) {
        return new Promise((resolve, reject) => {
            conexion.query(
                `UPDATE personas SET primer_nombre = ?, segundo_nombre = ?, primer_apellido = ?, segundo_apellido = ?, cedula = ?, fecha_nacimiento = ?, genero = ?, parroquia_id = ? WHERE id = ?`,
                [
                    (primerNombre || "").trim(),
                    (segundoNombre || "").trim() || null,
                    (primerApellido || "").trim(),
                    (segundoApellido || "").trim() || null,
                    (cedula || "").trim(),
                    fechaNacimiento,
                    genero,
                    parroquiaId || null,
                    id
                ],
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados.affectedRows);
                }
            );
        });
    },

    eliminar(id) {
        return new Promise((resolve, reject) => {
            conexion.query(
                `DELETE FROM personas WHERE id = ?`,
                [id],
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados.affectedRows);
                }
            );
        });
    }

};