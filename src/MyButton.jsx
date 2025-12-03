function MyButton({ color, text }) {
  return (
    <button
      style={{
        background: color,
        color: "white",
        padding: "10px 15px",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer",
        margin: "5px"
      }}
      onClick={() => alert(text)}
    >
      {text}
    </button>
  );
}

export default MyButton;
