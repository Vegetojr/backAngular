const alumnosService = require('../services/alumnos.service');


const createAlumno = async (req, res) => 
{
    try 
    {
        const result = await alumnosService.create(req.body);
        res.status(201).json(result);
    } 
    catch (error) 
    {
        res.status(400).json({
            message: error.message
        });
    }
};

const getAlumnos = async (req, res) => 
{
    try 
    {
        const alumnos = await alumnosService.getAll();
        res.json(alumnos);
    } 
    catch (error) 
    {
        res.status(500).json({
            message: error.message
        });
    }
};

const getAlumno = async (req, res) => 
{
    try 
    {
        const alumno = await alumnosService.getById(req.params.id);
        res.json(alumno);
    } 
    catch (error) 
    {
        res.status(500).json({
            message: error.message
        });
    }
};



const updateAlumno = async (req, res) => 
{
    try 
{
        const result = await alumnosService.update(req.params.id, req.body);
        res.json(result);
    } 
    catch (error) 
    {
        res.status(400).json({
            message: error.message
        });
    }
};

const deleteAlumno = async (req, res) => 
{
    try 
    {
        await alumnosService.remove(req.params.id);
        res.json({
            message: "Alumno eliminado correctamente"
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
    getAlumnos,
    getAlumno,
    createAlumno,
    updateAlumno,
    deleteAlumno
};