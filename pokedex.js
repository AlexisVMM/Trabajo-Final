const fetchPokemon = () => {
    const pokeNameInput = document.getElementById("pokenameInput");
    let pokeName = pokeNameInput.value.toLowerCase().trim();
    
    if (pokeName === "") {
        alert("Por favor, escribe el nombre de un Pokémon");
        return;
    }

    const url = `https://pokeapi.co/api/v2/pokemon/${pokeName}`;

    fetch(url)
        .then((res) => {
            if (!res.ok) {
                // Si la respuesta no es correcta (404), lanzamos un error para el catch
                throw new Error("Pokémon no encontrado");
            }
            return res.json();
        })
        .then((data) => {
            // 1. Cambiar la imagen del Pokémon (Sprite oficial)
            let pokeImg = data.sprites.front_default;
            document.getElementById("pokeImg").src = pokeImg;
            document.getElementById("pokeImg").style.display = "block"; // Asegura que se vea

            // 2. Insertar Datos básicos
            document.getElementById("pokeNameText").innerText = `Nombre: ${data.name.toUpperCase()}`;
            document.getElementById("pokeHe").innerText = `Altura: ${data.height / 10} m`;
            document.getElementById("pokewe").innerText = `Peso: ${data.weight / 10} kg`;
            
            // Formatea el ID para que tenga 3 dígitos (ej: #009)
            document.getElementById("pokeid").innerText = `#${data.id.toString().padStart(3, '0')}`;
            document.getElementById("pokeorder").innerText = `Orden: ${data.order}`;

            // 3. Tipos
            const types = data.types.map(item => item.type.name).join(', ');
            document.getElementById("pokeType").innerText = `Tipo: ${types.toUpperCase()}`;

            // 4. Habilidad
            const item = data.abilities[0]?.ability.name || "Ninguna";
            document.getElementById("pokeitem").innerText = `Habilidad: ${item.toUpperCase()}`;

            // 5. Movimientos
            document.getElementById("pokemove1").innerText = data.moves[0]?.move.name ? `• ${data.moves[0].move.name}` : "--";
            document.getElementById("pokemove2").innerText = data.moves[1]?.move.name ? `• ${data.moves[1].move.name}` : "--";
            document.getElementById("pokemove3").innerText = data.moves[2]?.move.name ? `• ${data.moves[2].move.name}` : "--";
            document.getElementById("pokemove4").innerText = data.moves[3]?.move.name ? `• ${data.moves[3].move.name}` : "--";
        })
        .catch((error) => {
            console.error(error);
            // Si falla, limpia la imagen rota y avisa
            document.getElementById("pokeImg").src = ""; 
            document.getElementById("pokeImg").alt = "No encontrado";
            alert("¡Pokémon no encontrado! Intenta de nuevo.");
        });
};

// Activar la búsqueda también con la tecla Enter
document.getElementById("pokenameInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        fetchPokemon();
    }
});