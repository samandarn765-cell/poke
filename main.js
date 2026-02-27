const pokeList = document.getElementById("poke")

pokemons.forEach(obyektlar => {
    const pokeCard = document.createElement("li");

    pokeCard.className=
    "w-[300px] bg-yellow-300 p-5 rounded-lg flex flex-col items-center gap-5"

    pokeCard.innerHTML= 
    `
    <h2>Ismi:${obyektlar.name}</h2>
    <img src="${obyektlar.img}"/>
    <p>Type:${obyektlar.type}</p>
    `
    pokeList.append(pokeCard)
});