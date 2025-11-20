const SearchResultItem = ({ pokemon, onAdd }) => {
  return (
    <div
      style={{
        border: "1px solid #e0e0e0",
        borderRadius: "14px",
        overflow: "hidden",
        background: "white",
        boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
        transition: "transform 0.2s",
      }}
    >
      <div style={{ padding: "1rem" }}>
        <h3
          style={{
            margin: "0 0 0.5rem",
            fontSize: "1.1rem",
            fontWeight: "bold",
          }}
        >
          {pokemon.name}
        </h3>
        <button
          onClick={() => onAdd(pokemon)}
          style={{
            width: "100%",
            padding: "0.6rem",
            background: "#1a73e8",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
            fontWeight: "bold",
            marginTop: "0.5rem",
          }}
        >
          Add to Party
        </button>
      </div>
    </div>
  );
};

export default SearchResultItem;
