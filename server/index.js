const express = require('express');
const cors = require('cors');
const { addMessage, getMessages } = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.post('/contact', async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email and message are required.' });
  }

  try {
    const result = await addMessage({ name, email, message });
    console.log('Saved message id', result.id, 'from', email);
    return res.status(201).json({ ok: true });
  } catch (err) {
    console.error('DB error:', err);
    return res.status(500).json({ error: 'Failed to save message.' });
  }
});

app.get('/messages', async (req, res) => {
  try {
    const msgs = await getMessages();
    res.json(msgs);
  } catch (err) {
    console.error('DB error:', err);
    res.status(500).json({ error: 'Failed to read messages.' });
  }
});

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
