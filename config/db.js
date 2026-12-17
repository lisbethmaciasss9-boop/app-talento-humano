const mysql = require('mysql2');

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'bd_talento_humano',
    port: 3307,
    waitForConnections: true,
    connectionLimit: 10
});


pool.getConnection((err, connection) => {
    if (err) {
        console.error('Error al conectar a MariaDB:', err.message);
    } else {
        console.log('Conectado exitosamente a MariaDB (bd_talento_humano)');
        connection.release();
    }
});

module.exports = pool.promise();