const prisma = require("../config/prisma");

const create = async (data) => 
{
    return await prisma.alumnos.create({
        data
    });
};

const getAll = async () => 
{
    return await prisma.alumnos.findMany();
};

const getById = async (id) => 
{
    const alumno = await prisma.alumnos.findUnique({
        where: { id: Number(id) }
    });

    if (!alumno) 
    {
        throw new Error('Alumno no encontrado');
    }
    return alumno;
};



const update = async (id, data) => 
{
    const alumno = await prisma.alumnos.update({
        where: { id: Number(id) },
        data
    });

    if (!alumno) 
    {
        throw new Error('Alumno no encontrado');
    }
    return alumno;
};

const remove = async (id) => 
{
    return await prisma.alumnos.delete({
        where: { id: Number(id) }
    });
};

module.exports = { getAll, getById, create, update, remove };