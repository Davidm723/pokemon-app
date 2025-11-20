import { useState, useEffect } from "react";
import axios from "axios";

const PokemonSearch = ({ onSearch }) => {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      if (query.trim()) {
        performSearch(query.trim());
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [query]);

  const performSearch = async (e) => {
    setLoading(true);
    setError("");
    onSearch([]);
    try {
      const response = await axios.get(
        `https://pokeapi.co/api/v2/pokemon/${query}`
      );
      console.log(response);
      const pokemon = {
        name: response.data.name,
        id: response.data.id,
        url: response.data.species.url,
      };
      onSearch([pokemon]);
    } catch (err) {
      setError("Search failed. Check your internet or API key.");
      onSearch([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center", margin: "2rem" }}>
      <input
        type="text"
        placeholder="Search PokeAPI (e.g., Pikachu)"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          padding: "0.8rem",
          width: "380px",
          fontSize: "1.1rem",
          borderRadius: "12px",
          border: "2px solid #ddd",
          outline: "none",
        }}
      />
      {loading && (
        <p style={{ margin: "1rem 0", color: "#1a73e8" }}>Searching...</p>
      )}
      {error && <p style={{ margin: "1rem 0", color: "crimson" }}>{error}</p>}
    </div>
  );
};

export default PokemonSearch;
