require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// CORS Configuration
const allowedOrigin = process.env.CORS_ORIGIN || '*';
app.use(cors({ origin: allowedOrigin }));
app.use(express.json());

// Serve static frontend files from ../client
app.use(express.static(path.join(__dirname, '../client')));

// Mongoose Schema & Model
const itemSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  category: { type: String, default: 'General' },
  completed: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

const Item = mongoose.model('Item', itemSchema);

// In-memory fallback store if MONGODB_URI is not provided during local testing
let memoryItems = [
  { _id: '1', title: 'Configure Cloud Database (MongoDB Atlas)', category: 'DevOps', completed: true },
  { _id: '2', title: 'Deploy Full-Stack App to Render', category: 'Deployment', completed: false },
];
let isMongoConnected = false;

// Connect to MongoDB Atlas if MONGODB_URI is configured
if (process.env.MONGODB_URI && !process.env.MONGODB_URI.includes('<username>')) {
  mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
      isMongoConnected = true;
      console.log('Connected to MongoDB Atlas production database');
    })
    .catch((err) => {
      console.error('MongoDB connection error, falling back to in-memory mode:', err.message);
    });
} else {
  console.log('Running in local fallback mode (set MONGODB_URI in .env for cloud persistence)');
}

// Health Check Endpoint (useful for Render/Railway monitoring)
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    environment: process.env.NODE_ENV || 'development',
    database: isMongoConnected ? 'MongoDB Atlas Connected' : 'In-Memory Fallback',
    timestamp: new Date().toISOString(),
  });
});

// GET all items
app.get('/api/items', async (req, res) => {
  try {
    if (isMongoConnected) {
      const items = await Item.find().sort({ createdAt: -1 });
      return res.json(items);
    }
    return res.json(memoryItems);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch items' });
  }
});

// POST create new item
app.post('/api/items', async (req, res) => {
  try {
    const { title, category } = req.body;
    if (!title || !title.trim()) {
      return res.status(400).json({ error: 'Title is required' });
    }

    if (isMongoConnected) {
      const newItem = await Item.create({ title: title.trim(), category: category || 'General' });
      return res.status(201).json(newItem);
    }

    const fallbackItem = {
      _id: Date.now().toString(),
      title: title.trim(),
      category: category || 'General',
      completed: false,
    };
    memoryItems.unshift(fallbackItem);
    return res.status(201).json(fallbackItem);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create item' });
  }
});

// PATCH toggle completion status
app.patch('/api/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (isMongoConnected) {
      const item = await Item.findById(id);
      if (!item) return res.status(404).json({ error: 'Item not found' });
      item.completed = !item.completed;
      await item.save();
      return res.json(item);
    }

    const idx = memoryItems.findIndex((i) => i._id === id);
    if (idx === -1) return res.status(404).json({ error: 'Item not found' });
    memoryItems[idx].completed = !memoryItems[idx].completed;
    return res.json(memoryItems[idx]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update item' });
  }
});

// DELETE item
app.delete('/api/items/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (isMongoConnected) {
      await Item.findByIdAndDelete(id);
      return res.status(204).send();
    }

    memoryItems = memoryItems.filter((i) => i._id !== id);
    return res.status(204).send();
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete item' });
  }
});

// Fallback route for SPA client
app.get('/{*splat}', (req, res) => {

    res.sendFile(path.join(__dirname, '../client/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
