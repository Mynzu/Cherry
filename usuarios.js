const express = require('express');
const router = express.Router();

const usuariosModel = require("../models/usuarios");
const conexion = require("../conexion");

const pideJson = (req) => {
    const accept = req.headers.accept || "";
    const contentType = req.headers["content-type"] || "";
    return accept.includes("application/json") || contentType.includes("application/json") || req.xhr;
};

const extraerValorCentro = (body = {}) => {
    const candidatos = [
        body.centro_salud_id,
        body.centro,
        body.id_centro,
        body.centro_id,
        body.centro_medico
    ];
    for (const val of candidatos) {
        if (val !== undefined && val !== null && String(val).trim() !== "") {
            return String(val).trim();
        }
    }
    return null;
};

const resolverSubregionId = (valorSubregion, codigoRegion) => {
    return new Promise((resolve, reject) => {
        if (valorSubregion !== null && valorSubregion !== undefined && String(valorSubregion).trim() !== "") {
            const limpio = String(valorSubregion).trim();
            if (/^\d+$/.test(limpio)) {
                return resolve(Number(limpio));
            }
        }

        const cod = codigoRegion ? String(codigoRegion).trim().toUpperCase() : "";
        if (!cod) {
            return resolve(null);
        }

        conexion.query(
            `SELECT id
             FROM subregiones
             WHERE UPPER(TRIM(codigo_region)) = ?
                OR UPPER(TRIM(nombre)) = ?
             LIMIT 1`,
            [cod, cod],
            (err, filas) => {
                if (err) return reject(err);
                if (filas && filas.length > 0) {
                    return resolve(filas[0].id);
                }

                // Si no existe ese código de región, lo crea automáticamente para que quede unido
                const nombreGenerado = cod.startsWith("REG-")
                    ? `Subregión ${cod.replace(/^REG-/, "")}`
                    : cod;

                conexion.query(
                    `INSERT INTO subregiones (codigo_region, nombre) VALUES (?, ?)`,
                    [cod, nombreGenerado],
                    (errIns, resIns) => {
                        if (errIns) return reject(errIns);
                        resolve(resIns.insertId);
                    }
                );
            }
        );
    });
};

const clavePorDefectoRol = (rol) => {
    const r = String(rol || "").trim().toLowerCase();
    if (r === "subregion") return "222222";
    if (r === "master") return "123456";
    return "111111";
};

// Listar todos los usuarios
router.get('/', function (req, res, next) {
    return usuariosModel
        .obtener()
        .then(usuarios => {
            if (pideJson(req)) {
                return res.json(usuarios);
            }
            return res.render("usuarios/ver", {
                usuarios: usuarios
            });
        })
        .catch(err => {
            console.error("Error obteniendo usuarios:", err);
            return res.status(500).send("No se pudieron cargar los trabajadores desde la base de datos.");
        });
});

// Registrar trabajador nuevo autorizando solo con la contraseña del Master
router.post('/registrar-trabajador', function (req, res) {
    const {
        usuario,
        contrasena,
        contrasena_secundaria = null,
        rol = 'centro',
        primer_nombre = null,
        segundo_nombre = null,
        primer_apellido = null,
        segundo_apellido = null,
        cedula = null,
        subregion_id = null,
        codigo_region = null,
        clave_master
    } = req.body;

    const claveTrabajador = (contrasena && String(contrasena).trim()) || clavePorDefectoRol(rol);
    const valorCentro = extraerValorCentro(req.body);

    if (!usuario || !clave_master) {
        return res.status(400).json({ error: "Faltan el usuario del trabajador o la contraseña del Master." });
    }

    const sqlMaster = `SELECT id, usuario FROM usuarios WHERE rol = 'master' AND contrasena = ? LIMIT 1`;

    return new Promise((resolve, reject) => {
        conexion.query(sqlMaster, [clave_master], (err, rows) => {
            if (err) reject(err);
            else resolve(rows[0] || null);
        });
    })
        .then(async masterValido => {
            if (!masterValido) {
                return res.status(401).json({ error: "Contraseña del Master incorrecta." });
            }

            const subIdResuelto = await resolverSubregionId(subregion_id, codigo_region);
            const idInsertado = await usuariosModel.insertar(usuario, claveTrabajador, rol, subIdResuelto, valorCentro);

            const sqlExtra = `
                UPDATE usuarios
                SET primer_nombre = COALESCE(?, primer_nombre),
                    segundo_nombre = COALESCE(?, segundo_nombre),
                    primer_apellido = COALESCE(?, primer_apellido),
                    segundo_apellido = COALESCE(?, segundo_apellido),
                    cedula = COALESCE(?, cedula)
                WHERE id = ?
            `;
            await new Promise((resolve, reject) => {
                conexion.query(
                    sqlExtra,
                    [primer_nombre, segundo_nombre, primer_apellido, segundo_apellido, cedula, idInsertado],
                    (err) => {
                        if (err) reject(err);
                        else resolve();
                    }
                );
            }).catch(errExtra => {
                console.warn("Aviso al guardar datos extra del trabajador:", errExtra.message);
            });

            const detalleExtra = (rol === 'centro' || rol === 'subregion') && contrasena_secundaria
                ? ' (con clave secundaria)'
                : '';

            await usuariosModel.registrarBitacora(
                masterValido.id,
                masterValido.usuario,
                `Registró trabajador '${usuario}' con rol '${rol}' (ID ${idInsertado})${detalleExtra}`
            ).catch(e => console.error("Error bitácora:", e));

            return res.status(201).json({
                ok: true,
                id: idInsertado,
                usuario,
                rol,
                message: `Trabajador '${usuario}' registrado con éxito.`
            });
        })
        .catch(err => {
            console.error("Error registrando trabajador:", err);
            return res.status(500).json({ error: "Error interno al registrar trabajador." });
        });
});

// Buscar usuario por ID, nombre de usuario o cédula
router.get('/buscar', function (req, res, next) {
    const criterio = req.query.criterio || (req.body && req.body.criterio);
    if (!criterio) {
        return res.status(400).send("Debe indicar un ID o nombre de usuario");
    }

    return usuariosModel
        .obtenerPorIdBusqueda(criterio)
        .then(usuario => {
            if (!usuario) {
                return res.status(404).send("No existe Usuario con ese criterio");
            }
            if (pideJson(req)) {
                return res.json(usuario);
            }
            return res.render("usuarios/detalle", {
                usuario: usuario
            });
        })
        .catch(err => {
            console.error("Error buscando usuario:", err);
            return res.status(500).send("Error buscando Usuario");
        });
});

// Actualizar usuario (incluye cédula, nombres, apellidos y clave opcional)
router.post('/actualizar', async function (req, res, next) {
    const {
        id,
        usuario,
        rol,
        subregion_id = null,
        codigo_region = null,
        primer_nombre = null,
        segundo_nombre = null,
        primer_apellido = null,
        segundo_apellido = null,
        cedula = null,
        contrasena = null
    } = req.body;

    const valorCentro = extraerValorCentro(req.body);

    if (!id || !usuario || !rol) {
        return res.status(400).json({ ok: false, error: "No hay suficientes datos para actualizar" });
    }

    try {
        const subIdResuelto = await resolverSubregionId(subregion_id, codigo_region);

        await usuariosModel.actualizar(id, usuario, rol, subIdResuelto, valorCentro, {
            primer_nombre,
            segundo_nombre,
            primer_apellido,
            segundo_apellido,
            cedula
        });

        if (contrasena && String(contrasena).trim() !== "") {
            await new Promise((resolve, reject) => {
                conexion.query(
                    `UPDATE usuarios SET contrasena = ? WHERE id = ?`,
                    [String(contrasena).trim(), id],
                    (err) => (err ? reject(err) : resolve())
                );
            });
        }

        await usuariosModel.registrarBitacora(
            req.body.usuario_actual_id || null,
            req.body.usuario_actual || usuario,
            `Actualizó usuario '${usuario}' (ID ${id}, cédula: ${cedula || 'sin cambio'})`
        ).catch(err => console.error("Error registrando bitácora:", err));

        if (pideJson(req)) {
            return res.json({ ok: true, id, usuario, rol, cedula });
        }
        return res.redirect("/usuarios");
    } catch (err) {
        console.error("Error actualizando usuario:", err);
        if (pideJson(req)) {
            return res.status(500).json({ ok: false, error: "Error actualizando Usuario" });
        }
        return res.status(500).send("Error actualizando Usuario");
    }
});

// Transferir usuario de subregión / centro / rol
router.post('/transferir', async function (req, res, next) {
    const {
        id,
        rol,
        subregion_id = null,
        codigo_region = null
    } = req.body;

    const valorCentro = extraerValorCentro(req.body);

    if (!id || !rol) {
        return res.status(400).json({ ok: false, error: "Faltan datos para transferir el usuario" });
    }

    try {
        const subIdResuelto = await resolverSubregionId(subregion_id, codigo_region);
        const filasAfectadas = await usuariosModel.transferir(id, rol, subIdResuelto, valorCentro);

        if (!filasAfectadas) {
            return res.status(404).json({ ok: false, error: "No se encontró el usuario a transferir" });
        }

        await usuariosModel.registrarBitacora(
            req.body.usuario_actual_id || null,
            req.body.usuario_actual || "sistema",
            `Transfirió usuario ID ${id} a rol '${rol}' (subregión: ${subIdResuelto || codigo_region || 'N/A'}, centro: ${valorCentro || 'N/A'})`
        ).catch(err => console.error("Error registrando bitácora:", err));

        if (pideJson(req)) {
            return res.json({ ok: true, id, rol });
        }
        return res.redirect("/usuarios");
    } catch (err) {
        console.error("Error transfiriendo usuario:", err);
        if (pideJson(req)) {
            return res.status(500).json({ ok: false, error: "Error transfiriendo Usuario" });
        }
        return res.status(500).send("Error transfiriendo Usuario");
    }
});

// Eliminar usuario
router.get('/eliminar/:id', function (req, res, next) {
    return usuariosModel
        .eliminar(req.params.id)
        .then(() => {
            if (pideJson(req)) {
                return res.json({ ok: true, id: req.params.id });
            }
            return res.redirect("/usuarios");
        })
        .catch(err => {
            console.error("Error eliminando usuario:", err);
            return res.status(500).send("Error eliminando Usuario");
        });
});

module.exports = router;