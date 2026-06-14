import { useEffect, useState } from "react";
import {
  fetchItems,
  createItem,
  updateItem,
  deleteItem,
} from "./api/items.js";

function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setItems(await fetchItems());
    } catch (err) {
      setError("Could not reach the API. Is the backend running?");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    await createItem({ name });
    setName("");
    load();
  };

  const handleToggle = async (item) => {
    await updateItem(item._id, { completed: !item.completed });
    load();
  };

  const handleDelete = async (id) => {
    await deleteItem(id);
    load();
  };

  return (
    <div className="container">
      <h1>MERN Item List</h1>

      <form onSubmit={handleAdd} className="form">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Add a new item..."
        />
        <button type="submit">Add</button>
      </form>

      {error && <p className="error">{error}</p>}

      <ul className="list">
        {items.map((item) => (
          <li key={item._id} className={item.completed ? "done" : ""}>
            <span onClick={() => handleToggle(item)}>{item.name}</span>
            <button onClick={() => handleDelete(item._id)}>✕</button>
          </li>
        ))}
      </ul>

      {items.length === 0 && !error && <p>No items yet. Add one above!</p>}
    </div>
  );
}

export default App;
