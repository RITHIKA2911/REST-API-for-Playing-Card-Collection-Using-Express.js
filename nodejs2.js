const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON body
app.use(express.json());

// In-memory data store
let cards = [];
let nextId = 1;

//  GET: List all cards
app.get('/cards', (req, res) => {
  res.json({
    success: true,
    data: cards
  });
});

// POST: Add a new card
app.post('/cards', (req, res) => {
  const { suit, value } = req.body;

  if (!suit || !value) {
    return res.status(400).json({
      success: false,
      message: 'Both suit and value are required!'
    });
  }

  const newCard = {
    id: nextId++,
    suit,
    value
  };
  cards.push(newCard);

  res.status(201).json({
    success: true,
    message: 'Card added successfully!',
    data: newCard
  });
});

//  GET: Retrieve a card by ID
app.get('/cards/:id', (req, res) => {
  const card = cards.find(c => c.id === parseInt(req.params.id));

  if (!card) {
    return res.status(404).json({
      success: false,
      message: 'Card not found'
    });
  }

  res.json({
    success: true,
    data: card
  });
});

//  DELETE: Remove a card by ID
app.delete('/cards/:id', (req, res) => {
  const cardIndex = cards.findIndex(c => c.id === parseInt(req.params.id));

  if (cardIndex === -1) {
    return res.status(404).json({
      success: false,
      message: 'Card not found'
    });
  }

  const removed = cards.splice(cardIndex, 1);

  res.json({
    success: true,
    message: 'Card deleted successfully',
    data: removed[0]
  });
});

// Server start
app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
