const conexion = require("../conexion");

function resolverCentroSaludId(valorCentro, rol) {
    return new Promise((resolve, reject) => {
        if (rol !== "centro") {
            return resolve(null);
        }

        // Si ya viene un número o string numérico (ej. 1 o "1")
        if (valorCentro !== null && valorCentro !== undefined && String(valorCentro).trim() !== "") {
            const limpio = String(valorCentro).trim();
            if (/^\d+$/.test(limpio)) {
                return resolve(Number(limpio));
            }

            // Si viene un código como 'HOSP-1' o nombre de centro
            return conexion.query(
                `SELECT id
                 FROM centros_salud
                 WHERE UPPER(TRIM(id_centro)) = UPPER(TRIM(?))
                    OR UPPER(TRIM(nombre)) = UPPER(TRIM(?))
                 LIMIT 1`,
                [limpio, limpio],
                (err, filas) => {
                    if (err) return reject(err);
                    if (filas && filas.length > 0) {
                        return resolve(filas[0].id);
                    }
                    // Si no empató con texto, cae al primer centro válido disponible
                    conexion.query(
                        `SELECT id FROM centros_salud ORDER BY id ASC LIMIT 1`,
                        (errFallback, filasFallback) => {
                            if (errFallback) return reject(errFallback);
                            resolve(filasFallback && filasFallback.length > 0 ? filasFallback[0].id : null);
                        }
                    );
                }
            );
        }

        // Si el rol es 'centro' y no se especificó centro, asigna el primero disponible
        conexion.query(
            `SELECT id FROM centros_salud ORDER BY id ASC LIMIT 1`,
            (err, filas) => {
                if (err) return reject(err);
                resolve(filas && filas.length > 0 ? filas[0].id : null);
            }
        );
    });
}

function normalizarAlcancePorRol(rol, subregionId = null, centroSaludId = null) {
    const rolLimpio = String(rol || "").trim().toLowerCase();
    if (rolLimpio === "master") {
        return { rol: rolLimpio, subregionId: null, centroSaludId: null };
    }
    if (rolLimpio === "subregion") {
        return { rol: rolLimpio, subregionId: subregionId || null, centroSaludId: null };
    }
    return {
        rol: rolLimpio || "centro",
        subregionId: null,
        centroSaludId: centroSaludId || null
    };
}

module.exports = {
    validarMaster(usuario, contrasena) {
        return new Promise((resolve, reject) => {
            const sql = `
                SELECT id, usuario, rol
                FROM usuarios
                WHERE usuario = ? AND contrasena = ? AND rol = 'master'
            `;
            conexion.query(sql, [usuario, contrasena], (err, resultados) => {
                if (err) reject(err);
                else resolve(resultados[0] || null);
            });
        });
    },

    validarSubRegion(usuario, contrasena, codigoRegion) {
        return new Promise((resolve, reject) => {
            const sql = `
                SELECT u.id, u.usuario, u.rol, u.subregion_id, s.codigo_region, s.nombre AS nombre_subregion
                FROM usuarios u
                INNER JOIN subregiones s ON u.subregion_id = s.id
                WHERE u.usuario = ? AND u.contrasena = ? AND s.codigo_region = ? AND u.rol = 'subregion'
            `;
            conexion.query(sql, [usuario, contrasena, codigoRegion], (err, resultados) => {
                if (err) reject(err);
                else resolve(resultados[0] || null);
            });
        });
    },

    validarCentroMedico(usuario, contrasena, idCentro) {
        return new Promise((resolve, reject) => {
            const sql = `
                SELECT u.id, u.usuario, u.rol, u.centro_salud_id, c.id_centro, c.nombre AS nombre_centro
                FROM usuarios u
                INNER JOIN centros_salud c ON u.centro_salud_id = c.id
                WHERE UPPER(TRIM(u.usuario)) = UPPER(TRIM(?))
                  AND u.contrasena = ?
                  AND UPPER(TRIM(c.id_centro)) = UPPER(TRIM(?))
                  AND u.rol = 'centro'
            `;
            conexion.query(sql, [usuario, contrasena, idCentro], (err, resultados) => {
                if (err) reject(err);
                else resolve(resultados[0] || null);
            });
        });
    },

    insertar(usuario, contrasena, rol, subregionId = null, centroSaludId = null) {
        return new Promise(async (resolve, reject) => {
            try {
                const centroResuelto = await resolverCentroSaludId(centroSaludId, rol);
                const alcance = normalizarAlcancePorRol(rol, subregionId, centroResuelto);

                const sql = `
                    INSERT INTO usuarios (usuario, contrasena, rol, subregion_id, centro_salud_id)
                    VALUES (?, ?, ?, ?, ?)
                `;
                conexion.query(
                    sql,
                    [
                        String(usuario).trim(),
                        contrasena,
                        alcance.rol,
                        alcance.subregionId,
                        alcance.centroSaludId
                    ],
                    (err, resultados) => {
                        if (err) reject(err);
                        else resolve(resultados.insertId);
                    }
                );
            } catch (error) {
                reject(error);
            }
        });
    },

    obtener() {
        return new Promise((resolve, reject) => {
            const sql = `
                SELECT
                    u.id,
                    u.usuario,
                    u.cedula,
                    u.primer_nombre,
                    u.segundo_nombre,
                    u.primer_apellido,
                    u.segundo_apellido,
                    u.rol,
                    u.subregion_id,
                    s.codigo_region,
                    s.nombre AS nombre_subregion,
                    u.centro_salud_id,
                    c.id_centro,
                    c.nombre AS nombre_centro
                FROM usuarios u
                LEFT JOIN subregiones s ON u.subregion_id = s.id
                LEFT JOIN centros_salud c ON u.centro_salud_id = c.id
                ORDER BY u.id ASC
            `;
            conexion.query(sql, (err, resultados) => {
                if (err) reject(err);
                else resolve(resultados);
            });
        });
    },

    obtenerPorIdBusqueda(criterio) {
        return new Promise((resolve, reject) => {
            const sql = `
                SELECT id, usuario, rol, subregion_id, centro_salud_id
                FROM usuarios
                WHERE id = ? OR usuario = ?
            `;
            conexion.query(sql, [criterio, criterio], (err, resultados) => {
                if (err) reject(err);
                else resolve(resultados[0] || null);
            });
        });
    },

    transferir(id, nuevoRol, nuevaSubregionId = null, nuevoCentroSaludId = null) {
        return new Promise(async (resolve, reject) => {
            try {
                const centroResuelto = await resolverCentroSaludId(nuevoCentroSaludId, nuevoRol);
                const alcance = normalizarAlcancePorRol(nuevoRol, nuevaSubregionId, centroResuelto);

                const sql = `
                    UPDATE usuarios
                    SET rol = ?, subregion_id = ?, centro_salud_id = ?
                    WHERE id = ?
                `;
                conexion.query(
                    sql,
                    [alcance.rol, alcance.subregionId, alcance.centroSaludId, id],
                    (err, resultados) => {
                        if (err) reject(err);
                        else resolve(resultados.affectedRows);
                    }
                );
            } catch (error) {
                reject(error);
            }
        });
    },

    actualizar(id, usuario, rol, subregionId = null, centroSaludId = null, datosExtra = {}) {
        return new Promise(async (resolve, reject) => {
            try {
                const centroResuelto = await resolverCentroSaludId(centroSaludId, rol);
                const alcance = normalizarAlcancePorRol(rol, subregionId, centroResuelto);

                const {
                    primer_nombre = null,
                    segundo_nombre = null,
                    primer_apellido = null,
                    segundo_apellido = null,
                    cedula = null
                } = datosExtra;

                const sql = `
                    UPDATE usuarios
                    SET usuario = ?,
                        rol = ?,
                        subregion_id = ?,
                        centro_salud_id = ?,
                        primer_nombre = COALESCE(?, primer_nombre),
                        segundo_nombre = COALESCE(?, segundo_nombre),
                        primer_apellido = COALESCE(?, primer_apellido),
                        segundo_apellido = COALESCE(?, segundo_apellido),
                        cedula = COALESCE(?, cedula)
                    WHERE id = ?
                `;
                conexion.query(
                    sql,
                    [
                        String(usuario).trim(),
                        alcance.rol,
                        alcance.subregionId,
                        alcance.centroSaludId,
                        primer_nombre,
                        segundo_nombre,
                        primer_apellido,
                        segundo_apellido,
                        cedula,
                        id
                    ],
                    (err, resultados) => {
                        if (err) reject(err);
                        else resolve(resultados.affectedRows);
                    }
                );
            } catch (error) {
                reject(error);
            }
        });
    },

    eliminar(id) {
        return new Promise((resolve, reject) => {
            conexion.query(`DELETE FROM usuarios WHERE id = ?`, [id], (err, resultados) => {
                if (err) reject(err);
                else resolve(resultados.affectedRows);
            });
        });
    },

    registrarBitacora(usuarioId, usuarioNombre, accion) {
        return new Promise((resolve, reject) => {
            const sql = `
                INSERT INTO bitacora (usuario_id, usuario_nombre, accion)
                VALUES (?, ?, ?)
            `;
            conexion.query(sql, [usuarioId || null, usuarioNombre, accion], (err, resultados) => {
                if (err) reject(err);
                else resolve(resultados.insertId);
            });
        });
    }
};