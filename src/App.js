// App.js
import React, { useState } from "react";
import "./App.css";
import { Card, Button, UserInfo } from "./Companets/Companet"; // Fayl nomi to‘g‘ri bo‘lishi kerak


function App() {


    const [son, setSon] = useState(0);
    return (
        <div>
            <h1>{son}</h1>
            <button onClick={() => setSon(son + 1)}>+</button>
        </div>
       
    )
}


export default App;
