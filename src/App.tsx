import "./App.css";
import { useState } from "react";
import PokemonCard from "./components/PokemonCard";

const pokemonList = [
  {
    name: "Bulbasaur",
    imgSrc: "https://www.pokepedia.fr/images/archive/e/ef/20141016140644%21Bulbizarre-RFVF.png"
  },
  {
    name: "Mew",
    imgSrc: "https://www.pokepedia.fr/images/archive/e/e6/20160228223456%21Mew-RFVF.png"
  },
  {
    name: "Pikachu",
    imgSrc: "https://www.pokepedia.fr/images/archive/e/e7/20141019220236%21Pikachu-RFVF.png"
  },
  {
    name: "Charmander",
    imgSrc: "https://www.pokepedia.fr/images/archive/8/89/20141016141328%21Salam%C3%A8che-RFVF.png"
  },
  {
    name: "Squirtle",
    imgSrc: "https://www.pokepedia.fr/images/archive/c/cc/20141016142207%21Carapuce-RFVF.png"
  },
  {
    name: "Meowth",
    imgSrc: "https://www.pokepedia.fr/images/archive/b/b8/20160811191339%21Miaouss-RFVF.png"
  }
 
];

function App() {
  const [pokemonName, setPokemonName] = useState("Bulbasaur");

  const pokemon = pokemonList.find((pokemon) => pokemon.name === pokemonName);

  if (!pokemon) {
    throw new Error("Invalid pokemon name");
  }

  return (
    <section className="PokemonShow">
      <h1>Pokemon List</h1>

      <section className="PokemonButton">
        <ul>
          {pokemonList.map((poke) => (
            <li key={poke.name}>
              <button
                onClick={() => setPokemonName(poke.name)}
                className={poke.name === pokemonName ? "active" : ""}
              >
                {poke.name}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <PokemonCard DataPokemon={pokemon} />
    </section>
  );
}
export default App;