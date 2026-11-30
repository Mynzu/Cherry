const conexion = require("../conexion");

module.exports = {
    validarMaster(usuario, contrasena) {
        return new Promise((resolve, reject) => {
            conexion.query(
                `SELECT id, usuario, rol FROM usuarios WHERE usuario = ? AND contrasena = ? AND rol = 'master'`,
                [usuario, contrasena],
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados[0]);
                }
            );
        });
    },

validarSubRegion(usuario, contrasena, codigoRegion) {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT u.id, u.usuario, u.rol, u.subregion_id, s.codigo_region, s.nombre AS nombre_subregion
            FROM usuarios u
            INNER JOIN subregiones s ON u.subregion_id = s.id
            WHERE UPPER(TRIM(u.usuario)) = UPPER(TRIM(?))
              AND u.contrasena = ?
              AND UPPER(TRIM(s.codigo_region)) = UPPER(TRIM(?))
              AND u.rol = 'subregion'
            LIMIT 1
        `;
        conexion.query(sql, [usuario, contrasena, codigoRegion], (err, resultados) => {
            if (err) reject(err);
            else resolve(resultados[0] || null);
        });
    });
},

    validarCentroMedico(usuario, contrasena, idCentro) {
        return new Promise((resolve, reject) => {
            conexion.query(
                `SELECT u.id, u.usuario, u.rol, u.centro_salud_id, c.id_centro, c.nombre AS nombre_centro
                 FROM usuarios u
                 INNER JOIN centros_salud c ON u.centro_salud_id = c.id
                 WHERE u.usuario = ?
                   AND u.contrasena = ?
                   AND UPPER(TRIM(c.id_centro)) = UPPER(TRIM(?))
                   AND u.rol = 'centro'`,
                [(usuario || "").trim(), contrasena, idCentro],
                (err, resultados) => {
                    if (err) reject(err);
                    else resolve(resultados[0]);
                }
            );
        });
    }
};