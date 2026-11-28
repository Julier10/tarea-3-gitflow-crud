const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let items = [
  { id: 1, nombre: 'Producto base', precio: 500, estado: 'disponible' }
];

app.get('/', (req, res) => {
  res.json({ mensaje: 'API CRUD funcionando con Git Flow' });
});

app.get('/api/items', (req, res) => {
  res.json(items);
});

app.get('/api/items/:id', (req, res) => {
  const item = items.find((i) => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Elemento no encontrado' });
  res.json(item);
});

app.post('/api/items', (req, res) => {
  const { nombre, precio, estado } = req.body;
  if (!nombre || precio === undefined) {
    return res.status(400).json({ error: 'nombre y precio son obligatorios' });
  }
  const nuevo = {
    id: items.length ? Math.max(...items.map((i) => i.id)) + 1 : 1,
    nombre,
    precio: Number(precio),
    estado: estado || 'disponible'
  };
  items.push(nuevo);
  res.status(201).json(nuevo);
});

app.put('/api/items/:id', (req, res) => {
  const item = items.find((i) => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Elemento no encontrado' });
  const { nombre, precio, estado } = req.body;
  if (nombre !== undefined) item.nombre = nombre;
  if (precio !== undefined) item.precio = Number(precio);
  if (estado !== undefined) item.estado = estado;
  res.json(item);
});

app.delete('/api/items/:id', (req, res) => {
  const index = items.findIndex((i) => i.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Elemento no encontrado' });
  const eliminado = items.splice(index, 1)[0];
  res.json({ mensaje: 'Elemento eliminado', eliminado });
});

app.listen(PORT, () => {
  console.log(`Servidor activo en http://localhost:${PORT}`);
});