import express from 'express';
import mongoose from 'mongoose';
import Item from './Item.js';

const FIELDS = ['name', 'store', 'serialNumber', 'category', 'price', 'purchaseDate', 'warrantyMonths'];
// Only whitelisted fields reach the database.
const pick = (body = {}) => Object.fromEntries(FIELDS.filter((f) => f in body).map((f) => [f, body[f]]));
const notFound = (res) => res.status(404).json({ error: 'Item not found' });

const app = express();
app.use(express.json({ limit: '10kb' }));

app.param('id', (req, res, next, id) =>
  mongoose.isValidObjectId(id) ? next() : res.status(400).json({ error: 'Invalid item id' }));

app.get('/api/items', async (_req, res) => {
  const items = (await Item.find()).map((i) => i.toJSON());
  res.json(items.sort((a, b) => a.expiryDate - b.expiryDate));
});

app.post('/api/items', async (req, res) => {
  const item = new Item(pick(req.body));
  await item.validate();
  res.status(201).json(await item.save());
});

app.put('/api/items/:id', async (req, res) => {
  const item = await Item.findById(req.params.id);
  if (!item) return notFound(res);
  res.json(await item.set(pick(req.body)).save());
});

app.delete('/api/items/:id', async (req, res) => {
  if (!(await Item.findByIdAndDelete(req.params.id))) return notFound(res);
  res.status(204).end();
});

app.use('/api', (_req, res) => res.status(404).json({ error: 'Route not found' }));

app.use((err, _req, res, _next) => {
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors)
      .map((e) => (e.name === 'CastError' ? `Invalid value for ${e.path}` : e.message)).join('. ');
    return res.status(400).json({ error: message });
  }
  if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Malformed JSON' });
  console.error(err);
  res.status(err.status || 500).json({ error: 'Something went wrong on the server' });
});

export default app;
