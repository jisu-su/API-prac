fetch("http://localhost:3000/pokemons")
  .then(function(response) {
    return response.json();
  })
  .then(function(data) {
    const list = document.getElementById("pokemon-list");

    data.forEach(function(pokemon) {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <img src="${pokemon.image_url}" alt="${pokemon.name}">
        <h2>No.${pokemon.id} ${pokemon.name}</h2>
        <p>타입: ${pokemon.types.join(", ")}</p>
        <p>키: ${pokemon.height}m / 몸무게: ${pokemon.weight}kg</p>
        <p>특성: ${pokemon.abilities.join(", ")}</p>
        <p>합체: ${pokemon.base_pokemons.join(" + ")}</p>
      `;

      list.appendChild(card);
    });
  });