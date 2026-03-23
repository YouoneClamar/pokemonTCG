import { useState, useEffect } from "react";
import { getCards } from "./api";

function App() {
  const [query, setQuery] = useState("");
  const [cards, setCards] = useState([]);
  const [deck, setDeck] = useState([]);

  // Load deck from localStorage
  useEffect(() => {
    const savedDeck = localStorage.getItem("myDeck");
    if (savedDeck) {
      setDeck(JSON.parse(savedDeck));
    }
  }, []);

  // Save deck to localStorage
  useEffect(() => {
    localStorage.setItem("myDeck", JSON.stringify(deck));
  }, [deck]);

  const handleSearch = async () => {
    if (!query) return;
    const data = await getCards(`name:${query.toLowerCase()}`);
    setCards(data.data || []);
  };

  const addToDeck = (card) => {
    // Rule 1: Max deck size = 60
    if (deck.length >= 60) {
      alert("Deck limit reached (60 cards).");
      return;
    }

    // Rule 2: Max 4 copies of the same card
    const copies = deck.filter((c) => c.id === card.id).length;
    if (copies >= 4) {
      alert("You can only have up to 4 copies of the same card.");
      return;
    }

    setDeck([...deck, card]);
  };

  const removeFromDeck = (cardId) => {
    setDeck(deck.filter((c, i) => !(c.id === cardId && i === deck.findIndex(d => d.id === cardId))));
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Pokémon TCG App</h1>

      {/* Search Bar */}
      <input
        type="text"
        placeholder="Search Pokémon..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ marginRight: "10px" }}
      />
      <button onClick={handleSearch}>Search</button>

      {/* Search Results */}
      <h2>Results</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {cards.map((card) => (
          <div key={card.id} style={{ margin: "10px" }}>
            <img
              src={card.images.small}
              alt={card.name}
              style={{ width: "150px", border: "1px solid #ccc" }}
            />
            <p>{card.name}</p>
            <button onClick={() => addToDeck(card)}>Add to Deck</button>
          </div>
        ))}
      </div>

      {/* Deck Section */}
      <h2>My Deck ({deck.length}/60)</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {deck.map((card, index) => (
          <div key={index} style={{ margin: "10px" }}>
            <img
              src={card.images.small}
              alt={card.name}
              style={{ width: "150px", border: "1px solid #ccc" }}
            />
            <p>{card.name}</p>
            <button onClick={() => removeFromDeck(card.id)}>Remove</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
