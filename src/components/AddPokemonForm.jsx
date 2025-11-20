import { useState } from "react";

const AddPokemonForm = ({ onAdd }) => {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd({ name });
      setName("");
    }
  };

  return (
    <>
      <form
        onSubmit={handleSubmit}
        style={{ textAlign: "center", margin: "2rem" }}
      >
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Pokemon Name"
          style={{ padding: "0.5rem", width: "200px" }}
        />
        <button
          type="submit"
          style={{ padding: "0.5rem 1rem", marginLeft: "0.5rem" }}
        >
          Add
        </button>
      </form>
    </>
  );
};

export default AddPokemonForm;
