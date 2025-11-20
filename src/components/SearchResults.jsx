import SearchResultItem from "./SearchResultItem";

const SearchResults = ({ results, onAdd }) => {
  if (!results || results.length === 0) return null;

  return (
    <section
      style={{
        padding: "1.5rem",
        background: "#f8f9fa",
        borderRadius: "16px",
        margin: "1rem",
      }}
    >
      <h2 style={{ margin: "0 0 1rem", color: "#333", textAlign: "center" }}>
        Search Results ({results.length})
      </h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "1.2rem",
        }}
      >
        {results.map((pokemon) => (
          <SearchResultItem key={pokemon.id} pokemon={pokemon} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
};

export default SearchResults;
