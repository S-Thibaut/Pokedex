import "./App.css";

import PokemonCard from "./components/PokemonCard";

const pokemonList = [
  {
    name: "Bulbasaur",
    imgSrc: "https://www.pokepedia.fr/images/e/ef/Bulbizarre-RFVF.png"
  },
  {
    name: "Mew",
    imgSrc: "https://www.pokepedia.fr/images/archive/e/e6/20160228223456%21Mew-RFVF.png"
  },
  {
    name: "Pikachu",
    imgSrc: "https://www.pokepedia.fr/images/archive/e/e7/20141019220236%21Pikachu-RFVF.png"
  }
];


function App() {
  return (
    <>
     <PokemonCard pokemon={pokemonList[0]} />
    </>
  );
}

export default App;