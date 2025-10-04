const API = "https://pokeapi.co/api/v2/pokemon";
const search = document.getElementById("search");
const pokemonsList = document.getElementById("pokemons");
const pokemonDetails = document.getElementById("pokemonDetails");
const loading = document.getElementById("loading");
const error = document.getElementById("error")
function showLoading(isLoading){
    loading.classList.toggle("hidden", !isLoading)
}
async function fetchPokemons() {
    try{
        showLoading(true);
        const res = await fetch(`${API}?limit=20`);
        const data = await res.json();
        renderPokemonList(data.results);
    }catch(error){
        showError(error.message);
        console.error(error);
    }finally{
        showLoading(false);
    }
}
async function fetchPokemonDetails(id) {
    try{
         showLoading(true);
        const res = await fetch(`${API}/${id}`);
         if (!res.ok) {
            if (res.status === 404) {
                showError("No matches found");
                return;
            }
            throw new Error(`Ошибка: ${res.status}`);
        }
        const data = await res.json();
        renderPokemonDetails(data);
    }catch(error){
        console.error(error);
    }finally{
         showLoading(false);
    }
}
function renderPokemonList(pokemons){
    pokemonsList.innerHTML = "";
    pokemons.forEach(async p => {
        const res = await fetch(p.url)
        const data = await res.json();
        const li = document.createElement("li")
        li.innerHTML = `
        <img src="${data.sprites.front_default}" alt="${data.name}">
        <h4>${data.name}</h4>
        `
         li.addEventListener("click", () => fetchPokemonDetails(data.id));
        pokemonsList.appendChild(li);
    });
}
function renderPokemonDetails(pd){
    pokemonDetails.innerHTML = "";
    pokemonDetails.classList.remove("hidden")
        const div = document.createElement("div")
        div.classList.add("pokemon");
        const types = pd.types.map(t => t.type.name).join(", ");
        const stats = pd.stats.map(s => s.stat.name).join(", ");
        div.innerHTML = `
        <div class="info">
        <h2>${pd.name} (#${pd.id})</h2>
        <p><strong>Typ:</strong> ${types}</p>
        <p><strong>Wzrost:</strong> ${pd.height}</p>
        <p><strong>Waga:</strong> ${pd.weight}</p>
        <ul>${stats}</ul>
        </div>
        <img src="${pd.sprites.front_default}" alt="${pd.name}">
        <div class="close">X</div>
        `;
        const closeButton = div.querySelector(".close");
        closeButton.addEventListener("click", () => {
            pokemonDetails.classList.toggle("hidden");
        })
    pokemonDetails.append(div); 
}
search.addEventListener("input", async e => {
    const name = e.target.value.trim().toLowerCase();
    if(name) {
         pokemonDetails.innerHTML = "";
        fetchPokemonDetails(name);
        pokemonDetails.classList.remove("hidden")
    }else{
        showError("no matches found");
    }
})

function showError(message){
    const errorBlock = document.querySelector("#error");
    errorBlock.innerHTML = `<p>${message}</p>`; 
    errorBlock.classList.remove("hidden");
}
fetchPokemons();