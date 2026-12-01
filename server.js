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

// POST 

app.post('/tatuajes', async (req, res) => {
    try {
        const { nombre, estilo, precio, descripcion } = req.body;

        if(!nombre || !estilo || !precio || precio <=0){
            return res.status(400).json({
                mensaje: 'Nombre, estilo, precio y precio valido son obligatorios '
            });
        }

        const [resultado] = await pool.query(
            'insert into tatuajes (nombre, estilo, precio, descripcion) values (?,?,?, ?)',
            [nombre, estilo, precio, descripcion]
        );

        res.status(201).json({
            mensaje: "Tauaje creado",
            id: resultado.insertId
        });

    } catch (error){
        console.log(error);
        res.status(500).json({
            mensaje:'Error al registrar el tatuaje '
        });
    }
});

// PUT 

app.put('/tatuajes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, estilo, precio, descripcion } = req.body;
        const [resultado] = await pool.query(
            'UPDATE tatuajes SET nombre= ?, estilo =?, precio = ?, descripcion=? where id = ?',
            [nombre, estilo, precio, descripcion, id]
        );

             if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Tatuaje no encontrado'
            });
        }

          res.json({mensaje : 'Tatuaje Actualizado'});

    } catch (error){
        console.log(error);
        res.status(500).json({
            mensaje:'Error al actualizar '
        });
    }
});

// DELETE 

app.delete('/tatuajes/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const [resultado] = await pool.query(
            'DELETE  from tatuajes where id = ?' , [id]
        );

      if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: 'Tatuaje no encontrado'
            });
        }
      res.json({mensaje : 'Tatuaje eliminado'});

    } catch (error){
        console.log(error);
        res.status(500).json({
            mensaje:'Error al aliminar el tatuaje '
        });
    }
});


app.listen(3000, () =>{
    console.log('Servidor funcionando en el puerto 3000')
})