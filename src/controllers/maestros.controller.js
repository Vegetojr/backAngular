const maestrosService = require('../services/maestros.service');



const createMaestro = async (req, res) => {
    try 
    {
        const result = await maestrosService.create(req.body);
        res.status(201).json(result);
    } 
    catch (error) 
    {
        res.status(400).json({
            message: error.message
        });
    }
};

const getMaestros = async (req, res) => 
{
    try 
    {
        const maestros = await maestrosService.getAll();
        res.json(maestros);
    } 
    catch (error) 
    {
        res.status(500).json({
            message: error.message
        });
    }
};

const getMaestro = async (req, res) => 
{
    try 
    {
        const maestro = await maestrosService.getById(req.params.id);
        res.json(maestro);
    } 
    catch (error) 
    {
        res.status(500).json({
            message: error.message
        });
    }
};



const updateMaestro = async (req, res) => 
    {
    try 
    {
        const result = await maestrosService.update(req.params.id, req.body);
        res.json(result);
    } 
    catch (error) 
    {
        res.status(400).json({
            message: error.message
        });
    }
};

const deleteMaestro = async (req, res) => 
{
    try 
    {
        await maestrosService.remove(req.params.id);
        res.json({
            message: "Maestro eliminado correctamente"
        });
    } 
    catch (error) 
    {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { 
    getMaestros, 
    getMaestro, 
    createMaestro, 
    updateMaestro, 
    deleteMaestro 
};