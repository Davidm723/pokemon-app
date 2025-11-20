import PokemonCard from "./PokemonCard";

const Party = ({ party, onRemove }) => {
  if (party.length === 0) {
    return (
      <p
        style={{
          textAlign: "center",
          color: "#666",
          fontSize: "1.2rem",
          margin: "3rem",
        }}
      >
        No Pokemon in your party yet!
      </p>
    );
  }

  return (
    <section
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "1rem",
        padding: "1rem",
      }}
    >
      {movies.map((pokemon, index) => (
        <PokemonCard
          key={`${pokemon.name}-${index}`}
          name={pokemon.name}
          index={index}
          onRemove={onRemove}
        />
      ))}
    </section>
  );
};

export default Party;
