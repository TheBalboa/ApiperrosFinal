document.addEventListener('DOMContentLoaded', function() {
    const URL_RAZAS = 'https://dog.ceo/api/breeds/list/all';
    const contenedor = document.getElementById('contenedor-perros');
    
    async function cargarRazasPerros() {
        mostrarCargando();
        
        try {
            const respuesta = await fetch(URL_RAZAS);
            const datos = await respuesta.json();
            
            if (datos.status === 'success') {
                const listaRazas = Object.keys(datos.message);
                mostrarRazas(listaRazas.slice(0, 20));
            }
        } catch (error) {
            mostrarError();
        }
    }
    
    function mostrarCargando() {
        contenedor.innerHTML = `
            <div class="cargando">
                <i class="fas fa-spinner fa-spin"></i>
                <p>Cargando razas de perros...</p>
            </div>
        `;
    }
    
    function mostrarError() {
        contenedor.innerHTML = `
            <div class="cargando">
                <i class="fas fa-exclamation-triangle"></i>
                <p>Error al cargar las razas. Intenta nuevamente.</p>
                <button onclick="location.reload()" style="margin-top:15px; padding:10px 20px; background:#2575fc; color:white; border:none; border-radius:5px; cursor:pointer;">
                    Reintentar
                </button>
            </div>
        `;
    }
    
    async function mostrarRazas(razas) {
        contenedor.innerHTML = '';
        
        for (let raza of razas) {
            await crearTarjetaPerro(raza);
        }
    }
    
    async function crearTarjetaPerro(raza) {
        try {
            const respuesta = await fetch(`https://dog.ceo/api/breed/${raza}/images/random/1`);
            const datos = await respuesta.json();
            
            if (datos.status === 'success' && datos.message.length > 0) {
                const tarjeta = document.createElement('div');
                tarjeta.className = 'tarjeta-perro';
                
                tarjeta.innerHTML = `
                    <a href="raza.html?raza=${raza}">
                        <div class="contenedor-imagen">
                            <img src="${datos.message[0]}" alt="${raza}" loading="lazy">
                        </div>
                        <div class="info-tarjeta">
                            <h3 class="nombre-raza">${raza.charAt(0).toUpperCase() + raza.slice(1)}</h3>
                            <p class="ver-mas">Ver más fotos →</p>
                        </div>
                    </a>
                `;
                
                contenedor.appendChild(tarjeta);
            }
        } catch (error) {
            console.log(`Error con raza ${raza}:`, error);
        }
    }
    
    cargarRazasPerros();
});