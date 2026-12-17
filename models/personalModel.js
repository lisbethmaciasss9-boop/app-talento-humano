const db = require('../config/db');

const PersonalModel = {
    obtenerTodos: async () => {
        const [rows] = await db.query('SELECT * FROM empleados ORDER BY id DESC');
        return rows;
    },

    crear: async (datos) => {
        const { nombres, apellidos, ciudad, telefono, sexo, email, fechanac, salario, profesion } = datos;
        const [result] = await db.query(
            'INSERT INTO empleados (nombres, apellidos, ciudad, telefono, sexo, email, fechanac, salario, profesion) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
            [nombres, apellidos, ciudad, telefono, sexo, email, fechanac, salario, profesion]
        );
        return result;
    },

    actualizar: async (id, datos) => {
        const { nombres, apellidos, ciudad, telefono, sexo, email, fechanac, salario, profesion } = datos;
        const [result] = await db.query(
            'UPDATE empleados SET nombres=?, apellidos=?, ciudad=?, telefono=?, sexo=?, email=?, fechanac=?, salario=?, profesion=? WHERE id=?',
            [nombres, apellidos, ciudad, telefono, sexo, email, fechanac, salario, profesion, id]
        );
        return result;
    },

    eliminar: async (id) => {
        const [result] = await db.query('DELETE FROM empleados WHERE id = ?', [id]);
        return result;
    }
};

module.exports = PersonalModel;