import { useState } from "react";

function App() {
  const [items, setItems] = useState([
    { id: 1, name: "Apple" },
    { id: 2, name: "Banana" },
    { id: 3, name: "Orange" },
    { id: 4, name: "Mango" }
  ]);

  const removeItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  return (
    <div className="container">
      <h1>Diffing, Key Props, Re-rendering Logic</h1>

    <h2>
  1 React uses a Virtual DOM<br />
  2 Diffing updates only the changed elements<br />
  3 Keys uniquely identify and track list items<br />
  4 Re-rendering happens only for affected components
</h2>
      <ul className="list">
        {items.map((item) => (
          <li key={item.id} className="list-item">
            {item.name}
            <button onClick={() => removeItem(item.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>

      
    </div>
  );
}

export default App;
