const express = require('express');
const app = express();
const PORT = 3000;

// "Base de datos" simulada
const libros = [
  { id: 1, titulo: 'Cien años de soledad', stock: 5 },
  { id: 2, titulo: 'El Aleph', stock: 0 },
  { id: 3, titulo: 'Rayuela', stock: 2 }
];

app.get('/api/libros/:id', (req, res) => {
  const id = Number(req.params.id);
  const libro = libros.find(l => l.id === id);

  if (!libro || libro.stock <= 0) {
    return res.status(404).json({ error: 'Libro no encontrado o sin stock' });
  }
  res.status(200).json(libro);
});

app.listen(PORT, () => {
  console.log(`ms-catalogo escuchando en http://localhost:${PORT}`);
});
