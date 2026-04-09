import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {

  // ✅ SAB hooks yaha hone chahiye
  const [pokemon, setPokemon] = useState([]);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get("http://localhost:5000/pokemon")
      .then(res => {
        setPokemon(res.data);
        setLoading(false);
      });
  }, []);

  const getDetails = async (name) => {
    const res = await axios.get(`http://localhost:5000/pokemon/${name}`);
    setSelected(res.data);
  };

  const filteredPokemon = pokemon.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Pokemon List</h1>

      {/* 🔍 SEARCH */}
      <input
        type="text"
        placeholder="Search Pokemon..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td>Loading...</td>
            </tr>
          ) : (
            filteredPokemon.map((p, i) => (
              <tr key={i} onClick={() => getDetails(p.name)}>
                <td>{p.name}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {selected && (
        <div>
          <h2>{selected.name}</h2>

          <h3>Types</h3>
          {selected.types.map((t, i) => (
            <p key={i}>{t.type.name}</p>
          ))}

          <h3>Moves</h3>
          {selected.moves.slice(0, 5).map((m, i) => (
            <p key={i}>{m.move.name}</p>
          ))}

          <h3>Game Indices</h3>
          {selected.game_indices.map((g, i) => (
            <p key={i}>{g.version.name}</p>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;