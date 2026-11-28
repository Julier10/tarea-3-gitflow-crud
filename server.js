const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

let items = [
  { id: 1, nombre: 'Producto base', precio: 500, estado: 'disponible' }
];

function esPrecioValido(precio) {
  const num = Number(precio);
  return precio !== undefined && precio !== null && precio !== '' && !Number.isNaN(num) && num > 0;
}

app.get('/', (req, res) => {
  res.json({ mensaje: 'API CRUD funcionando con Git Flow' });
});

app.get('/api/items', (req, res) => {
  const { estado } = req.query;
  if (estado) {
    const filtrados = items.filter((i) => i.estado.toLowerCase() === String(estado).toLowerCase());
    return res.json(filtrados);
  }
  res.json(items);
});

app.get('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id) || id <= 0) {
    return res.status(400).json({ error: 'El id debe ser un número positivo' });
  }
  const item = items.find((i) => i.id === id);
  if (!item) return res.status(404).json({ error: 'Elemento no encontrado' });
  res.json(item);
});

app.post('/api/items', (req, res) => {
  const { nombre, precio, estado } = req.body;
  if (!nombre || !esPrecioValido(precio)) {
    return res.status(400).json({ error: 'nombre es obligatorio y precio debe ser un número mayor que 0' });
  }
  const nuevo = {
    id: items.length ? Math.max(...items.map((i) => i.id)) + 1 : 1,
    nombre: String(nombre).trim(),
    precio: Number(precio),
    estado: estado ? String(estado).trim() : 'disponible'
  };
  items.push(nuevo);
  res.status(201).json(nuevo);
});

app.put('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id) || id <= 0) {
    return res.status(400).json({ error: 'El id debe ser un número positivo' });
  }
  const item = items.find((i) => i.id === id);
  if (!item) return res.status(404).json({ error: 'Elemento no encontrado' });

  const { nombre, precio, estado } = req.body;
  if (precio !== undefined && !esPrecioValido(precio)) {
    return res.status(400).json({ error: 'precio debe ser un número mayor que 0' });
  }
  if (nombre !== undefined) item.nombre = String(nombre).trim();
  if (precio !== undefined) item.precio = Number(precio);
  if (estado !== undefined) item.estado = String(estado).trim();
  res.json(item);
});

app.delete('/api/items/:id', (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id) || id <= 0) {
    return res.status(400).json({ error: 'El id debe ser un número positivo' });
  }
  const index = items.findIndex((i) => i.id === id);
  if (index === -1) return res.status(404).json({ error: 'Elemento no encontrado' });
  const eliminado = items.splice(index, 1)[0];
  res.json({ mensaje: 'Elemento eliminado', eliminado });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() });
});

app.listen(PORT, () => {
  console.log(`Servidor activo en http://localhost:${PORT}`);
});