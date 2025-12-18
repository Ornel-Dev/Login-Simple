const express = require('express');
const app = express();
const path = require('path'); // Necesario para manejar rutas de archivos
const port = 3000;

// Middleware para procesar JSON (importante para recibir datos del fetch)
app.use(express.json());

// Middleware para servir archivos estáticos 
app.use(express.static(path.join(__dirname, '.')));

const mysql = require('mysql2/promise');

// Creo la conexión a la base de datos
const connection = mysql.createPool({
    host: 'localhost',
    user: 'root',
    database: 'login_sena',
   
});

// Ruta principal: Entrega el archivo HTML
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Ruta de Login
app.post('/login', async (req, res) => {
    // Ahora los datos vienen en el body
    const { usuario, clave } = req.body; 

    try {
        const [results, fields] = await connection.query(
            'SELECT * FROM `usuarios` WHERE `usuario` = ? AND `clave` = ? ',
            [usuario, clave]
        );

        if (results.length > 0) {
            res.status(200).json({ message: 'Inicio Sesión Correctamente' });
        } else {
            res.status(401).json({ message: 'Datos ingresados incorrectamente' });
        }
    } catch (err) {
        console.log(err);
        res.status(500).send('Error del servidor');
    }
});

app.listen(port, () => {
    console.log(`Aplicación corriendo en http://localhost:${port}`);
});
