const conexion = require("../conexion");

module.exports = {
    // Registrar una nueva acción en la bitácora
    insertar(usuarioId, usuarioNombre, accion, fecha = null) {
        return new Promise((resolve, reject) => {
            const nombreLimpio = (usuarioNombre || "sistema").trim();
            const accionLimpia = (accion || "").trim();

            if (fecha) {
                conexion.query(
                    `INSERT INTO bitacora (usuario_id, usuario_nombre, accion, fecha) VALUES (?, ?, ?, ?)`,
                    [usuarioId || null, nombreLimpio, accionLimpia, fecha],
                    (err, resultados) => {
                        if (err) reject(err);
                        else resolve(resultados.insertId);
                    }
                );
            } else {
                conexion.query(
                    `INSERT INTO bitacora (usuario_id, usuario_nombre, accion) VALUES (?, ?, ?)`,
                    [usuarioId || null, nombreLimpio, accionLimpia],
                    (err, resultados) => {
                        if (err) reject(err);
                        else resolve(resultados.insertId);
                    }
                );
            }
        });
    },

    // Obtener todos los registros de la bitácora para mostrarlos en la vista o en JSON
    obtener() {
        return new Promise((resolve, reject) => {
            conexion.query(
                `SELECT id, usuario_id, usuario_nombre, accion, fecha FROM bitacora ORDER BY id DESC`,
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados);
                }
            );
        });
    },

    // Obtener registros de la bitácora filtrados por usuario_id
    obtenerPorUsuarioId(usuarioId) {
        return new Promise((resolve, reject) => {
            conexion.query(
                `SELECT id, usuario_id, usuario_nombre, accion, fecha
                 FROM bitacora
                 WHERE usuario_id = ?
                 ORDER BY id DESC`,
                [usuarioId],
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados);
                }
            );
        });
    }
};