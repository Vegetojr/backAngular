//poner un puerto a la escuhca 

//base del servidor

const express = require('express');

const cors = require("cors");

const authRoutes=require('./routes/auth.routes')
const alumnosRoutes = require('./routes/alumnos.routes');
const maestrosRoutes = require('./routes/maestros.routes');

require("dotenv").config();

const app = express();

app.use(cors({origin: "*", // Permite peticiones desde cualquier IP
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]}));

app.use(express.json());

app.use('/auth',authRoutes)
app.use('/alumnos', alumnosRoutes);
app.use('/maestros', maestrosRoutes);


const PORT = 3000;
app.listen(PORT,'0.0.0.0', () => {
    console.log(`servidor corriendo`)
});