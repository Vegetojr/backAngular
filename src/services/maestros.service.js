const prisma = require("../config/prisma");

const create = async (data) => 
{
    return await prisma.maestros.create({
        data
    });
};

const getAll = async () => 
{
    return await prisma.maestros.findMany();
};

const getById = async (id) => 
{
    const maestro = await prisma.maestros.findUnique({
        where: { id: Number(id) }
    });

    if (!maestro) 
    {
        throw new Error('Maestro no encontrado');
    }
    return maestro;
};



const update = async (id, data) => 
{
    const maestro = await prisma.maestros.update({
        where: { id: Number(id) },
        data
    });

    if (!maestro) 
    {

        throw new Error('Maestro no encontrado');
    }
    return maestro;
};

const remove = async (id) => 
{
    return await prisma.maestros.delete({
        where: { id: Number(id) }
    });
};

module.exports = { getAll, getById, create, update, remove };