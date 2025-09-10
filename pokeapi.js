const TOTAL_POKEMON = 1025;
let offset = 0;
const PAGE_SIZE = 12;

async function getRandomPokemonIds(count) {
  const ids = new Set();
  while (ids.size < count) {
    ids.add(Math.floor(Math.random() * TOTAL_POKEMON) + 1);
  }
  return Array.from(ids);
}

async function fetchPokemonById(id) {
  const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
  if (!response.ok) {
    throw new Error("Could not fetch resource");
  }
  return await response.json();
}

async function renderPokemonGrid() {
  const grid = document.getElementById("pokemonGrid");

  const ids = await getRandomPokemonIds(PAGE_SIZE);
  const promises = ids.map(id => fetchPokemonById(id));
  const pokemons = await Promise.all(promises);

  pokemons.forEach(pokemon => {
    const card = document.createElement("div");
    card.className = "flex flex-col items-center border border-gray-300 bg-white rounded-lg shadow p-4 transition-transform duration-200 hover:shadow-xl hover:scale-105";
    card.innerHTML = `
      <img src="${pokemon.sprites.front_default}" alt="${pokemon.name}" class="mb-2 w-20 h-20 object-contain">
      <h3 class="text-lg font-bold mb-2">${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h3>
      <p class="text-gray-700 text-sm mb-1">ID: ${pokemon.id}</p>
      <p class="text-gray-600 text-sm mb-1">Type: ${pokemon.types.map(t => t.type.name).join(', ')}</p>
      <p class="text-gray-700 text-sm mb-1">Weight: ${pokemon.weight}</p>
    `;
    grid.appendChild(card);
  })
}

document.getElementById("loadMoreBtn").addEventListener("click", renderPokemonGrid);
renderPokemonGrid();

async function fetchData() {
  try {
    const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`)

    if (!response.ok) {
      throw new Error("Could not fetch resource");
    }

    const data = await response.json();
    const pokemonSprite = data.sprites.front_default;
    const pokemonNameDisplay = data.name;
    const pokemonId = data.id;
    const pokemonType = data.types.map(t => t.type.name).join(', ');
    const pokemonWeight = data.weight;

    document.getElementById("pokemonSprite").src = pokemonSprite;
    document.getElementById("pokemonTitle").textContent = pokemonNameDisplay.charAt(0).toUpperCase() + pokemonNameDisplay.slice(1);
    document.getElementById("pokemonId").textContent = `ID: ${pokemonId}`;
    document.getElementById("pokemonType").textContent = `Type: ${pokemonType}`;
    document.getElementById("pokemonWeight").textContent = `Weight: ${pokemonWeight}`;

    document.getElementById("pokemonCard").style.display = "block";

    console.log(data.id);
  }
  catch (error) {
    console.error(error);
  }
}