const express = require('express');
const app = express();
const noteModel = require("../models/note");

app.use(express.json()); // parse JSON


// POST a new note with title and optional content
app.post("/", async (req, res) => {
    try {
        // const { title, content } = req.body;

        // Create new note
        const newNote = new noteModel({
            title: req.body.title,
            content: req.body.content
        });


        // Save to DB
        const savedNote = await newNote.save();
        res.status(201).json(savedNote);
        res.json({ message: "Note created successfully" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = app;
