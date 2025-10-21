const pokemonList = [
  {
    name: "bulbasaur",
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

function PokemonCard() {
  const pokemon = pokemonList[2];
  return (
    <figure>
      {pokemon.imgSrc ? <img src={pokemon.imgSrc} alt={pokemon.name} />
        : <p>???</p>
      }
      <figcaption>{pokemon.name}</figcaption>
    </figure>
  );
  
}

export default PokemonCard;