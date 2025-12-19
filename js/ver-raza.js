document.addEventListener('DOMContentLoaded', function() {
    const parametros = new URLSearchParams(window.location.search);
    const raza = parametros.get('raza');
    const contenedor = document.getElementById('fotos-raza');
    const titulo = document.getElementById('titulo-raza');
    const descripcion = document.getElementById('descripcion-raza');
    
    if (!raza) {
        window.location.href = 'index.html';
        return;
    }
    
    async function cargarFotosRaza() {
        mostrarCargando();
        
        titulo.textContent = raza.charAt(0).toUpperCase() + raza.slice(1);
        descripcion.textContent = `Mostrando fotos de la raza ${raza}`;
        
        try {
            const respuesta = await fetch(`https://dog.ceo/api/breed/${raza}/images`);
            const datos = await respuesta.json();
            
            if (datos.status === 'success') {
                mostrarFotos(datos.message.slice(0, 12));
            }
        } catch (error) {
            mostrarError();
        }
    }
    
    function mostrarCargando() {
        contenedor.innerHTML = `
            <div class="cargando">
                <i class="fas fa-spinner fa-spin"></i>
                <p>Cargando fotos...</p>
            </div>
        `;
    }
    
    function mostrarError() {
        contenedor.innerHTML = `
            <div class="cargando">
                <i class="fas fa-exclamation-triangle"></i>
                <p>Error al cargar las fotos.</p>
                <a href="index.html" style="display:inline-block; margin-top:15px; padding:10px 20px; background:#2575fc; color:white; text-decoration:none; border-radius:5px;">
                    Volver al inicio
                </a>
            </div>
        `;
    }
    
    function mostrarFotos(fotos) {
        contenedor.innerHTML = '';
        
        fotos.forEach(function(foto, index) {
            const divFoto = document.createElement('div');
            divFoto.className = 'foto-raza';
            
            divFoto.innerHTML = `
                <img src="${foto}" alt="${raza} ${index + 1}" loading="lazy">
            `;
            
            contenedor.appendChild(divFoto);
        });
    }
    
    cargarFotosRaza();
});