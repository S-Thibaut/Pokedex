import "./PokemonCard.css"


interface PokemonCard {
  name: string;
  imgSrc?: string;
}


function PokemonCard({DataPokemon}) {
  return (
    <figure className="StylePokemon">
      {DataPokemon.imgSrc ? <img src={DataPokemon.imgSrc} alt={DataPokemon.name} />
        : <p>???</p>
      }
      <figcaption>{DataPokemon.name}</figcaption>
    </figure>
  );
}


export default PokemonCard;