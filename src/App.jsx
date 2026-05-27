import { useState } from 'react'
import './App.css'
import shinySoundFile from './assets/shiny_sound.mp3'

function App() {

  const [pokemon, setpokemon] = useState({ 
    poke: '', 
    num: '', 
    nome: '', 
    altura: '', 
    peso: '', 
    sprite: '',
    sprite_shiny: ''
  });

  const [showShiny, setShowShiny] = useState(false);

  const handleChange = (e) => {
    setpokemon({
      ...pokemon, [e.target.name]: e.target.value,
    });
   };


 const buscarpoke = async (pokemon) => {
    const normalizedPokemon = pokemon.trim().toLowerCase();

    const response = await fetch (
      `https://pokeapi.co/api/v2/pokemon/${normalizedPokemon}/`
    );

    const data = await response.json();
    const sprite = data.sprites?.front_default || '';
    const cry = data.cries?.latest || '';

    setpokemon((prev) => ({
      ...prev,
      num: data.id || '',
      nome: data.name || '',
      altura: data.height || '',
      peso: data.weight || '',
      sprite: data.sprites?.front_default || '',
      sprite_shiny: data.sprites?.front_shiny || ''
    }));
    setShowShiny(false);
    return data.id || null;
  };


  const playCry = (id) => {
    if (!id) return;
    const url = `/cries/cries/pokemon/latest/${id}.ogg`;
    const audio = new Audio(url);
    audio.play().catch((err) => console.warn('Audio play failed', err));
  };

  const playShinySound = () => {
    const audio = new Audio(shinySoundFile);
    audio.play().catch((err) => console.warn('Shiny sound failed', err));
  };

  const toggleShiny = () => {
    if (!showShiny) {
      playShinySound();
    }
    setShowShiny((s) => !s);
  };

  const fetchRandomPokemon = async () => {
    const randomId = Math.floor(Math.random() * 1000) + 1;
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${randomId}/`);
    const data = await response.json();
    
    setpokemon((prev) => ({
      ...prev,
      poke: data.name || '',
      num: data.id || '',
      nome: data.name || '',
      altura: data.height || '',
      peso: data.weight || '',
      sprite: data.sprites?.front_default || '',
      sprite_shiny: data.sprites?.front_shiny || ''
    }));
    setShowShiny(false);
    return data.id || null;
  };

   
  return( 
      <div className='container'>
        <header className='header'>
          <h2> PokéPi </h2>
        </header>
      <div className='pokedex'>
        <h2> Pokedex Lite (de pobre) </h2>
        <input
        type='text'
        name='poke'
        placeholder='Quem é esse Pokémon?'
        value={pokemon.poke}
        onChange={handleChange}
        />
        <br/><br/>

        <button type='button' onClick={async () => { const id = await buscarpoke(pokemon.poke); playCry(id); }}> IT'S PIKACHU! </button>
        <button className='a' type='button' onClick={async () => { const id = await fetchRandomPokemon(); playCry(id); }}> PokéBola vai! </button>

        {pokemon.nome && (
          <div className='pokemon-result'>
            <p>{pokemon.nome}</p>
            <p>Pokédex: {pokemon.num}</p>
            <img src={showShiny && pokemon.sprite_shiny ? pokemon.sprite_shiny : pokemon.sprite} alt={pokemon.nome || 'Pokemon Sprite'} id="pokemonSprite" />
            <div>
              <button className='s' type='button' onClick={toggleShiny} disabled={!pokemon.sprite_shiny}>
                {showShiny ? 'Mostrar Normal' : 'Mostrar Shiny'}
              </button>
              {!pokemon.sprite_shiny && (
                <p className='hint'>Shiny indisponível para este Pokémon.</p>
              )}
            </div>
            //////
            <p>Altura: {pokemon.altura}</p>
            <p>Peso: {pokemon.peso}</p> 
          </div>
        )}
      </div>
      <footer className='footer'>
        <p>Izandra Nascimento - 2026</p>
      </footer>
    </div>
  );
 
}

export default App;
