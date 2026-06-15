// Arreglo con las 10 canciones y sus respectivos enlaces de YouTube incorporados
const cancionesLimbus = [
    {
        title: "Fly My Wings",
        artist: "MILI",
        image: "https://raw.githubusercontent.com/lovetheasuna/Limbus-Company-Assets/main/Backgrounds/Title/Title_Canto4.png",
        ytUrl: "https://www.youtube.com/watch?v=fwa7S-0V_y0"
    },
    {
        title: "Compass",
        artist: "MILI",
        image: "https://raw.githubusercontent.com/lovetheasuna/Limbus-Company-Assets/main/Backgrounds/Title/Title_Canto5.png",
        ytUrl: "https://www.youtube.com/watch?v=S8gGfG6nK1k"
    },
    {
        title: "Through Patches Of Violet",
        artist: "MILI",
        image: "https://raw.githubusercontent.com/lovetheasuna/Limbus-Company-Assets/main/Backgrounds/Title/Title_Canto6.png",
        ytUrl: "https://www.youtube.com/watch?v=8mGf0Y8T_Lg"
    },
    {
        title: "Hero",
        artist: "MILI",
        image: "https://raw.githubusercontent.com/lovetheasuna/Limbus-Company-Assets/main/Backgrounds/Title/Title_Canto7.png",
        ytUrl: "https://www.youtube.com/watch?v=bO8O5MvT3lQ"
    },
    {
        title: "Tian Tian",
        artist: "MILI",
        image: "https://raw.githubusercontent.com/lovetheasuna/Limbus-Company-Assets/main/Backgrounds/Story/S704_B.png",
        ytUrl: "https://www.youtube.com/watch?v=mYm6V1zYmXk"
    },
    {
        title: "SAIKAI",
        artist: "MILI",
        image: "https://raw.githubusercontent.com/lovetheasuna/Limbus-Company-Assets/main/Backgrounds/Story/S633_B.png",
        ytUrl: "https://www.youtube.com/watch?v=gT82iRdfCoo"
    },
    {
        title: "Canto IX Boss 1 Battle theme 2",
        artist: "Studio EIM / Limbus OST",
        image: "https://raw.githubusercontent.com/lovetheasuna/Limbus-Company-Assets/main/Backgrounds/MainUI/MainUI_Background_5.png",
        ytUrl: "https://www.youtube.com/watch?v=q6b9x9xL87g"
    },
    {
        title: "Canto IX Boss 9 Battle theme",
        artist: "Studio EIM / Limbus OST",
        image: "https://raw.githubusercontent.com/lovetheasuna/Limbus-Company-Assets/main/Backgrounds/MainUI/MainUI_Background_0.png",
        ytUrl: "https://www.youtube.com/watch?v=7W8F0eDk9G8"
    },
    {
        title: "Middle Finger Toujou (Special Clip)",
        artist: "Limbus Company Theme",
        image: "https://raw.githubusercontent.com/lovetheasuna/Limbus-Company-Assets/main/Backgrounds/Story/S518_B.png",
        ytUrl: "https://www.youtube.com/watch?v=NLQb2vAuaOw"
    },
    {
        title: "Canto VII Boss 4 Battle Theme",
        artist: "Studio EIM",
        image: "https://raw.githubusercontent.com/lovetheasuna/Limbus-Company-Assets/main/Backgrounds/MainUI/MainUI_Background_4.png",
        ytUrl: "https://www.youtube.com/watch?v=rX_HnU2pE6Y"
    }
];

function inicializarJukebox(lista) {
    const grid = document.getElementById('music-grid');
    grid.innerHTML = "";

    lista.forEach(track => {
        const tarjeta = document.createElement('div');
        tarjeta.classList.add('music-card');

        tarjeta.innerHTML = `
            <div class="image-container">
                <img src="${track.image}" alt="${track.title}" class="track-img" onerror="this.src='https://via.placeholder.com/300?text=Limbus+Music'">
            </div>
            <div class="track-info">
                <h3 class="track-title" title="${track.title}">${track.title}</h3>
                <p class="track-artist">${track.artist}</p>
            </div>
        `;

        // Evento que se ejecuta al hacer clic en cualquiera de las 10 tarjetas
        tarjeta.addEventListener('click', () => {
            // Actualiza la barra inferior fija con la información de la canción seleccionada
            document.getElementById('player-img').src = track.image;
            document.getElementById('player-title').textContent = track.title;
            document.getElementById('player-artist').textContent = track.artist;
            document.getElementById('status-text').textContent = "🎬 Abriendo ventana de confirmación...";

            // Ventana de confirmación igual para todas las canciones
            if (confirm(`Has seleccionado: ${track.title}\n¿Quieres abrir el enlace oficial en YouTube para escucharla?`)) {
                window.open(track.ytUrl, '_blank');
                document.getElementById('status-text').textContent = "🔊 Abierto en una nueva pestaña";
            } else {
                document.getElementById('status-text').textContent = "❌ Redirección cancelada";
            }
        });

        grid.appendChild(tarjeta);
    });
}

// Cargar todo cuando el árbol DOM de HTML esté listo
document.addEventListener('DOMContentLoaded', () => {
    inicializarJukebox(cancionesLimbus);
});