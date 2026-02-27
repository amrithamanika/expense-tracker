import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "Food",
    date: ""
  });
  const [editId, setEditId] = useState(null);

  const API = "http://localhost:5000/expenses";

  useEffect(() => {
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    const res = await axios.get(API);
    setExpenses(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`${API}/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post(API, form);
    }

    setForm({
      title: "",
      amount: "",
      category: "Food",
      date: ""
    });

    fetchExpenses();
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchExpenses();
  };

  const handleEdit = (expense) => {
    setForm({
      title: expense.title,
      amount: expense.amount,
      category: expense.category,
      date: expense.date.slice(0, 10)
    });
    setEditId(expense._id);
  };

  return (
    <div className="main-container">
      <h2>Expense Tracker</h2>

      {/* FORM CARD */}
      <div className="card form-card">
        <form onSubmit={handleSubmit}>
          <input
            name="title"
            placeholder="Expense Title"
            value={form.title}
            onChange={handleChange}
            required
          />

          <input
            name="amount"
            type="number"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option>Food</option>
            <option>Travel</option>
            <option>Bills</option>
            <option>Shopping</option>
            <option>Other</option>
          </select>

          <input
            name="date"
            type="date"
            value={form.date}
            onChange={handleChange}
            required
          />

          <button type="submit">
            {editId ? "Update Expense" : "Add Expense"}
          </button>
        </form>
      </div>

      {/* TABLE CARD */}
      <div className="card table-card">
        <h3>Expense List</h3>

        <table className="expense-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Amount</th>
              <th>Category</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {expenses.length === 0 ? (
              <tr>
                <td colSpan="5" className="no-data">
                  No expenses added
                </td>
              </tr>
            ) : (
              expenses.map((e) => (
                <tr key={e._id}>
                  <td>{e.title}</td>
                  <td>₹{e.amount}</td>
                  <td>{e.category}</td>
                  <td>{new Date(e.date).toLocaleDateString()}</td>
                  <td>
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(e)}
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(e._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;