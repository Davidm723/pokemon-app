import { useState } from "react";
import AddPokemonForm from "./components/AddPokemonForm";
import PokemonSearch from "./components/PokemonSearch";
import SearchResults from "./components/SearchResults";
import Party from "./components/Party";

const App = () => {
  const [party, setParty] = useState([]);
  const [searchResults, setSearchResults] = useState([]);

  const handleAddPokemon = (pokemon) => {
    if (!party.find((p) => p.id === pokemon.id)) {
      setParty((currentparty) => [...currentparty, pokemon]);
    }
  };

  const handleRemove = (index) => {
    setParty((currentparty) => currentparty.filter((_, i) => i !== index));
  };

  const handleSearch = (results) => {
    setSearchResults(results);
  };

  const handleAddFromSearch = async (apiPokemon) => {
    try {
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${apiPokemon.name}/`
      );
      const data = await response.json();

      const newPokemon = {
        id: data.id,
        name: data.name,
      };

      handleAddPokemon(newPokemon);
      setSearchResults([]);
    } catch (err) {
      console.error("Failed to fetch pokemon details");
    }
  };

  return (
    <>
      <h1
        style={{
          background: "navy",
          color: "white",
          padding: "1rem",
          textAlign: "center",
        }}
      >
        My Party
      </h1>
      <main style={{ maxWidth: "1200px", margin: "0 auto", padding: "1rem" }}>
        <AddPokemonForm onAdd={handleAddPokemon} />
        <PokemonSearch onSearch={handleSearch} />
        <SearchResults results={searchResults} onAdd={handleAddFromSearch} />
        <Party party={party} onRemove={handleRemove} />
      </main>
    </>
  );
};

export default App;
