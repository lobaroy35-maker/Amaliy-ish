

 function Card(props) {
    return (
        <div>
            <h1>Salom Card {props.name }</h1>
        </div>
    );
}

 function Button(props) {
    return (
        <div>
            <h1>Salom Button{props.name }</h1>
        </div>
    );
}

 function UserInfo(props) {
    return (
        <div>
            <h1>Salom UserInfo {props.name }</h1>
        </div>
    );
}
function Counter() {
    const [son, setSon] = useState(0);
    return (
        <div>
            <h1>{son}</h1>
            <button onClick={() => setSon(son + 1)}>+</button>
        </div>
       
    )
}
export{Card, Button, UserInfo, Counter};
