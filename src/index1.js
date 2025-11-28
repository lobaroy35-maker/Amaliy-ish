import { useState } from "react";
import "./App.css";

function App() {
  const [salom, alik] = useState([
    { title: "salomlar", id: 1 },
    { title: "salomlar", id: 2 },
    { title: "salomlar", id: 3 },
  ]);

  const deletee = (id) => {
    alik((pre) => {
      return pre.filter((event) => event.id !== id);
    });
  };

  return (
    <div className="App">
      <div>
        {salom.map((soat) => {
          return (
            <div key={soat.id}>
              <h1>{soat.title}</h1>
              <button onClick={() => deletee(soat.id)}>o'chirish</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
