const prisma = require("../config/prisma");

const bcrypt = require('bcryptjs');

const jwt = require('jsonwebtoken');

const Groq = require("groq-sdk");
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const login = async ({ email, password }) => {
    const user = await prisma.users.findUnique({
        where: { email }
    });

    if (!user) {
        throw new Error('credenciales invalidas');
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);


    if (!isPasswordValid) {
        throw new Error('credenciales invalidas');
    }

    const token = jwt.sign({
        userId: user.id,
        email: user.email,
    },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );

    return {
        message: 'login correcto',
        token,
        user:
        {
            id: user.id,
            name: user.name,
            email: user.email
        }
    }
}


const register = async ({ name, email, password }) => {
    const existeUser = await prisma.users.findUnique({ where: { email } })
    if (existeUser) {
        throw new Error("El correo ya esta registrado")
    }
    const hashPass = await bcrypt.hash(password, 10)

    const user = await prisma.users.create(
        {
            data:
            {
                name,
                email,
                password: hashPass
            }
        });

    return {
        message: 'usario registrado',
        user:
        {
            id: user.id,
            name: user.name,
            email: user.email
        }
    }
}

const getUsers = async () => {
    return await prisma.users.findMany(
        {
            select:
            {
                id: true,
                name: true,
                email: true
            }
        }
    )
}



const getUserId = async (id) => {
    const user = await prisma.users.findUnique(
        {
            where: { id: Number(id) },
            select:
            {
                id: true,
                name: true,
                email: true
            }
        }
    );

    if (!user) {
        throw new Error('Usario no encontrado')
    }
    return user
}

const updateUser = async (id, data) => {
    const updateData = {
        name: data.name,
        email: data.email
    };

    if (data.password && data.password.trim() !== '') {
        updateData.password = await bcrypt.hash(data.password, 10);
    }

    const user = await prisma.users.update({
        where: { id: Number(id) },
        data: updateData
    });

    return {
        message: 'Usuario actualizado correctamente',
        user: {
            id: user.id,
            name: user.name,
            email: user.email
        }
    };
};

const ai = async ({ prompt }) => {
    if (!prompt) {
        throw new Error('Debes enviar un prompt (mensaje) para la IA');
    }


    const chatCompletion = await groq.chat.completions.create({
        messages: [
            {
                role: "user",
                content: prompt,
            },
        ],

        model: "llama-3.1-8b-instant",
    });

    return {
        message: "Respuesta generada con éxito",
        respuesta: chatCompletion.choices[0]?.message?.content || ""
    };
}


const deleteUser = async (id) => {
    const user = await prisma.users.delete({
        where: { id: Number(id) }
    });
    return { message: 'Usuario eliminado correctamente' };
}

module.exports = {
    login,
    register,
    getUsers,
    getUserId,
    updateUser,
    ai,
    deleteUser
}
