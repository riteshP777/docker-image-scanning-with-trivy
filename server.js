const express = require("express");

const app = express();
const PORT = process.env.PORT || 5050;
let nextId = 1;
const items = [];

app.use(express.json());

app.get("/api/items", (req, res) => {
    res.json(items);
});

app.get("/api/items/:id", (req, res) => {
    const item = items.find((entry) => entry.id === Number(req.params.id));
    if (!item) {
        return res.status(404).json({ error: "Item not found" });
    }
    res.json(item);
});

app.post("/api/items", (req, res) => {
    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    if (!name) {
        return res.status(400).json({ error: "A non-empty name is required" });
    }

    const item = { id: nextId++, name };
    items.push(item);
    res.status(201).json(item);
});

app.put("/api/items/:id", (req, res) => {
    const item = items.find((entry) => entry.id === Number(req.params.id));
    if (!item) {
        return res.status(404).json({ error: "Item not found" });
    }

    const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
    if (!name) {
        return res.status(400).json({ error: "A non-empty name is required" });
    }

    item.name = name;
    res.json(item);
});

app.delete("/api/items/:id", (req, res) => {
    const itemIndex = items.findIndex((entry) => entry.id === Number(req.params.id));
    if (itemIndex === -1) {
        return res.status(404).json({ error: "Item not found" });
    }

    items.splice(itemIndex, 1);
    res.status(204).end();
});

app.listen(PORT, () => {
    console.log(`REST API running on port ${PORT}`);
});
