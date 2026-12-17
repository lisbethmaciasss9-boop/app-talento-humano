const PersonalModel = require('../models/personalModel');

const personalController = {
    listar: async (req, res) => {
        try {
            const listaPersonal = await PersonalModel.obtenerTodos();
            res.render('index', { personal: listaPersonal, editando: null });
        } catch (error) {
            res.status(500).send('Error al cargar los datos: ' + error.message);
        }
    },

    guardar: async (req, res) => {
        try {
            await PersonalModel.crear(req.body);
            res.redirect('/');
        } catch (error) {
            res.status(500).send('Error al guardar el registro: ' + error.message);
        }
    },

    editarVista: async (req, res) => {
        try {
            const id = req.params.id;
            const listaPersonal = await PersonalModel.obtenerTodos();
            const registroEditar = listaPersonal.find(item => item.id == id);
            res.render('index', { personal: listaPersonal, editando: registroEditar });
        } catch (error) {
            res.status(500).send('Error al cargar edición: ' + error.message);
        }
    },

    actualizar: async (req, res) => {
        try {
            await PersonalModel.actualizar(req.params.id, req.body);
            res.redirect('/');
        } catch (error) {
            res.status(500).send('Error al actualizar: ' + error.message);
        }
    },

    eliminar: async (req, res) => {
        try {
            await PersonalModel.eliminar(req.params.id);
            res.redirect('/');
        } catch (error) {
            res.status(500).send('Error al eliminar: ' + error.message);
        }
    }
};

module.exports = personalController;