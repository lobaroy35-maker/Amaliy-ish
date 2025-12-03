import { useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import Salom from "./Salom";
import Card from "./Card";
import MyButton from "./MyButton";

function App() {

  // 4-amaliy ish: matn almashtirish
  const [text, setText] = useState("salom");
  function changeText() {
    setText(text === "salom" ? "hayr" : "salom");
  }

  // 5-amaliy ish: oddiy ro‘yxat
  const [items] = useState([
    { id: 1, title: "React" },
    { id: 2, title: "JSX" },
    { id: 3, title: "Props" },
  ]);

  // 6-amaliy ish: listdan element o‘chirish
  const [list, setList] = useState([
    { id: 1, name: "Olma" },
    { id: 2, name: "Banana" },
    { id: 3, name: "Gilos" },
  ]);

  function deleteItem(id) {
    setList(list.filter((item) => item.id !== id));
  }

  // 9-amaliy ish: Inputdan jonli qiymat
  const [inputValue, setInputValue] = useState("");

  // 10-amaliy ish: o‘quvchilar jadvali
  const [students] = useState([
    { ism: "Ali", yosh: 16 },
    { ism: "Laylo", yosh: 17 },
    { ism: "Sardor", yosh: 16 },
  ]);

  return (
    <div style={{ padding: "20px" }}>

      {/* 1-amaliy ish */}
      <h1>React ga xush kelibsiz!</h1>
      <hr />

      {/* 2-amaliy ish */}
      <Header />
      <Footer />
      <hr />

      {/* 3-amaliy ish */}
      <Salom name="Ali" />
      <Salom name="Madina" />
      <Salom name="Sardor" />
      <hr />

      {/* 4-amaliy ish */}
      <h2>{text}</h2>
      <button onClick={changeText}>Matnni almashtir</button>
      <hr />

      {/* 5-amaliy ish */}
      <h2>Map orqali ro‘yxat</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.title}</li>
        ))}
      </ul>
      <hr />

      {/* 6-amaliy ish */}
      <h2>Listdan element o‘chirish</h2>
      {list.map((item) => (
        <div key={item.id}>
          {item.name}
          <button onClick={() => deleteItem(item.id)}>Delete</button>
        </div>
      ))}
      <hr />

      {/* 7-amaliy ish */}
      <h2>Card komponent (props bilan)</h2>
      <Card title="Tabiat" img="https://picsum.photos/100" text="Go‘zal tabiat" />
      <Card title="Mashina" img="https://picsum.photos/101" text="Yangi avtomobil" />
      <Card title="Uy" img="https://picsum.photos/102" text="Zamonaviy uy" />
      <hr />

      {/* 8-amaliy ish */}
      <h2>Button (props bilan)</h2>
      <MyButton color="blue" text="Bos!" />
      <MyButton color="green" text="Start" />
      <MyButton color="red" text="Stop" />
      <hr />

      {/* 9-amaliy ish */}
      <h2>Inputdan jonli qiymat olish</h2>
      <input
        type="text"
        placeholder="Yozing..."
        onChange={(e) => setInputValue(e.target.value)}
      />
      <h3>Natija: {inputValue}</h3>
      <hr />

      {/* 10-amaliy ish */}
      <h2>O‘quvchilar ro‘yxati (jadval ko‘rinishida)</h2>
      <table border="1" cellPadding="8">
        <thead>
          <tr>
            <th>Ism</th>
            <th>Yosh</th>
          </tr>
        </thead>
        <tbody>
          {students.map((st, index) => (
            <tr key={index}>
              <td>{st.ism}</td>
              <td>{st.yosh}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;
