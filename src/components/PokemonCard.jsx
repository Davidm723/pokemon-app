const PokemonCard = ({ name, onRemove, index }) => {
  return (
    <div
      style={{
        border: "2px solid #333",
        borderRadius: "12px",
        padding: "1rem",
        margin: "1rem",
        width: "220px",
        textAlign: "center",
        background: "#f9f9f9",
      }}
    >
      <h3>
        <strong>{name}</strong>
      </h3>
      <button onClick={() => onRemove(index)}>Remove</button>
    </div>
  );
};
 export default PokemonCard;