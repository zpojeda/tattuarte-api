import express from 'express';

import pool from './db.js'

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
    res.json({
        mensaje : "API funcionando"
    });
}); 


app.get('/conexion', async (req, res) => {
    try {
        await pool.query('SELECT 1');
        res.json({mensaje:'Conexion exitosa'})

    } catch (error){
        console.log(error);
        res.status(500).json({
            mensaje:'Error de conexión'
        });
    }
});

// ================== GET
app.get('/tatuajes', async (req, res) => {
    try {
        
        const [filas] = await pool.query(
            'select * from tatuajes'
        );
        res.json(filas);

    } catch (error){
        console.log(error);
        res.status(500).json({
            mensaje:'Error al consultar tatuajes'
        });
    }
});

// ===== GET por ID

app.get('/tatuajes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const [filas] = await pool.query(
            'select * from tatuajes where id = ?' , [id]
        );

        if (filas.length === 0) {
            return res.status(404).json({
                mensaje: 'Tatuaje no encontrado'
            });
        }
        res.json(filas[0]);

    } catch (error){
        console.log(error);
        res.status(500).json({
            mensaje:'Error al consultar tatuaje por id '
        });
    }
});







app.listen(3000, () =>{
    console.log('Servidor funcionando en el puerto 3000')
})