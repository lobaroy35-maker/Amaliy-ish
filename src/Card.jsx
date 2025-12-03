function Card(props) {
  return (
    <div
      style={{
        border: "1px solid black",
        width: "200px",
        padding: "10px",
        margin: "10px",
        borderRadius: "8px",
      }}
    >
      <img
        src={props.img}
        alt="rasm"
        style={{ width: "100%", borderRadius: "6px" }}
      />
      <h1>{props.name}</h1>
      <h3>{props.title}</h3>
      <p>{props.text}</p>
    </div>
  );
}

export default Card;
