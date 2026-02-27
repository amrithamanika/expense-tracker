const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb+srv://amrithamanikandan162005:amritha@amritha.e10c6.mongodb.net/expenseDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const Expense = mongoose.model("Expense", {
  title: String,
  amount: Number,
  category: String,
  date: Date
});

// Create
app.post("/expenses", async (req, res) => {
  res.json(await Expense.create(req.body));
});

// Read
app.get("/expenses", async (req, res) => {
  res.json(await Expense.find());
});

// Update
app.put("/expenses/:id", async (req, res) => {
  res.json(await Expense.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

// Delete
app.delete("/expenses/:id", async (req, res) => {
  await Expense.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

app.listen(5000, () => console.log("Server running on port 5000"));