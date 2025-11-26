import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// =======================
// 🔗 MONGODB CONNECTION
// =======================

mongoose
    .connect(process.env.MONGO_URI, {
        serverSelectionTimeoutMS: 5000,
    })
    .then(() => console.log("MongoDB Connected"))
    .catch((err) => console.log("MongoDB Error:", err.message));

// =======================
// 📌 TODO MODEL
// =======================

const todoSchema = new mongoose.Schema({
    text: { type: String, required: true },
    completed: { type: Boolean, default: false },
});

const Todo = mongoose.model("Todo", todoSchema);

// =======================
// 📌 ROUTES
// =======================

app.get("/todos", async (req, res) => {
    try {
        const todos = await Todo.find();
        res.json(todos);
    } catch (err) {
        res.status(500).json({ error: "Failed to load todos" });
    }
});

app.post("/todos", async (req, res) => {
    try {
        const todo = await Todo.create({ text: req.body.text });
        res.json(todo);
    } catch (err) {
        res.status(500).json({ error: "Failed to create todo" });
    }
});

app.delete("/todos/:id", async (req, res) => {
    try {
        await Todo.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ error: "Failed to delete todo" });
    }
});

// =======================
// 🚀 SERVER START (IMPORTANT FOR RENDER)
// =======================

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Server running on port", PORT));
