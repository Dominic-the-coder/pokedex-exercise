import React from "react";

function PokemonGrid(props) {
  const { pokemons } = props;
  return (
    <div className="pokemon-grid">
      {/* 
                INSTRUCTION: 
                if pokemons data is available, display the pokemons in a 3-columns grid. 
                You may use the css class "pokemon-card" to style each pokemon card.
                if not, display a "No pokemons found." message 
            */}

      {pokemons.length > 0 ? (
        pokemons.map((pokemon) => (
          <div className="pokemon-card">
            <h1>{pokemon.name}</h1>
            <h3>Type:{pokemon.type}</h3>
            <h3>Level:{pokemon.level}</h3>
          </div>
        ))
      ) : (
        <h1>no pokemons found</h1>
      )}
    </div>
  );
}

export default PokemonGrid;