import express from "express";
import mongoose from "mongoose";
import cors from "cors";

const app = express();

// CORS
app.use(cors({
    origin: "*",
    methods: "GET,POST,DELETE"
}));

app.use(express.json());

// MongoDB Atlas connection
mongoose.connect("mongodb+srv://deepakanitha1426_db_user:3iTLGy3lN8rVlcci@cluster0.fatl570.mongodb.net/todos?retryWrites=true&w=majority")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log("DB Error:", err));

// Todo Schema
const todoSchema = new mongoose.Schema({
    text: { type: String, required: true },
    completed: { type: Boolean, default: false },
});

const Todo = mongoose.model("Todo", todoSchema);

// Routes
app.get("/", (req, res) => {
    res.send("Todo API is running");
});

app.get("/todos", async (req, res) => {
    try {
        const todos = await Todo.find();
        res.json(todos);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post("/todos", async (req, res) => {
    try {
        const { text } = req.body;
        const todo = await Todo.create({ text });
        res.json(todo);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete("/todos/:id", async (req, res) => {
    try {
        await Todo.findByIdAndDelete(req.params.id);
        res.json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Render PORT FIX
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
