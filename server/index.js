const express = require('express');
const cors = require('cors');
const { randomUUID } = require('crypto');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory records store
let records = [
    { _id: '1', name: 'Samyuktha M N', position: 'Data Analyst', level: 'Senior' }
];

app.get('/record', (req, res) => {
    res.json(records);
});

app.get('/record/:id', (req, res) => {
    const r = records.find((x) => x._id === req.params.id);
    if (!r) return res.status(404).json({ error: 'Not found' });
    res.json(r);
});

app.post('/record', (req, res) => {
    const body = req.body || {};
    const newRecord = { _id: randomUUID(), ...body };
    records.push(newRecord);
    res.status(201).json(newRecord);
});

app.patch('/record/:id', (req, res) => {
    const idx = records.findIndex((x) => x._id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Not found' });
    records[idx] = { ...records[idx], ...req.body };
    res.json(records[idx]);
});

app.delete('/record/:id', (req, res) => {
    const idx = records.findIndex((x) => x._id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Not found' });
    const removed = records.splice(idx, 1);
    res.json({ success: true, removed: removed[0] });
});

const port = process.env.PORT || 5050;
app.listen(port, () => console.log(`Mock server listening on http://localhost:${port}`));
