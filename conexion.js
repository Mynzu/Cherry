const mysql = require("mysql2");

const conexion = mysql.createPool({
    host: "127.0.0.1",
    user: "root",
    password: "",
    database: "registro_vacuna",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

module.exports = conexion;