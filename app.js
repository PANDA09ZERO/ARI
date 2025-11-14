// Configuración - ¡EDITA ESTO!
const config = {
    nombreChica: 'Ari', // Cambia por su nombre
    mensajePersonal: 'No sé si te guste la combinación de colores, pero la hice con cariño, pensando en ti y en los tonos que sé que te gustan.' // Personaliza tu mensaje
};

// Flores disponibles con emojis bonitos
const flores = [
    { clase: 'white', emoji: '🌸', nombre: 'Flor Blanca' },
    { clase: 'black', emoji: '🌑', nombre: 'Flor Negra' },
    { clase: 'pink', emoji: '💮', nombre: 'Flor Rosada' },
    { clase: 'gold', emoji: '🌼', nombre: 'Flor Dorada' },
    { clase: 'purple', emoji: '🌺', nombre: 'Flor Morada' }
];

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    // Configurar nombre y mensaje
    document.getElementById('nombreChica').textContent = config.nombreChica;
    document.getElementById('personalMessage').textContent = config.mensajePersonal;
    
    // Crear ramo inicial
    createBouquet();
});

// Función para crear el ramo
function createBouquet() {
    const bouquet = document.getElementById('bouquetContainer');
    bouquet.innerHTML = '';
    
    // Crear flores en posición de ramo
    const totalFlores = 15;
    const centerX = bouquet.offsetWidth / 2;
    const centerY = bouquet.offsetHeight - 50;
    
    for (let i = 0; i < totalFlores; i++) {
        const flor = flores[Math.floor(Math.random() * flores.length)];
        const flowerElement = document.createElement('div');
        
        flowerElement.className = `flower ${flor.clase} float`;
        flowerElement.innerHTML = flor.emoji;
        flowerElement.title = flor.nombre;
        
        // Posición en forma de ramo
        const angle = (i / totalFlores) * Math.PI;
        const distance = 100 + Math.random() * 80;
        const x = centerX + Math.cos(angle) * distance - 50;
        const y = centerY - Math.sin(angle) * distance * 0.7 - Math.random() * 50;
        
        flowerElement.style.left = `${x}px`;
        flowerElement.style.top = `${y}px`;
        flowerElement.style.animationDelay = `${Math.random() * 2}s`;
        flowerElement.style.fontSize = `${2 + Math.random() * 1}rem`;
        
        // Efecto al hacer clic
        flowerElement.addEventListener('click', function() {
            this.classList.add('bounce');
            createParticles(this.getBoundingClientRect(), flor.clase);
            setTimeout(() => this.classList.remove('bounce'), 500);
        });
        
        bouquet.appendChild(flowerElement);
    }
}

// Función para animar todas las flores
function animateFlowers() {
    const flowers = document.querySelectorAll('.flower');

    // Sonido
    const sound = document.getElementById("starSound");
    sound.currentTime = 0; 
    sound.play();

    flowers.forEach(flower => {
        flower.style.animation = 'bounce 0.5s ease';
        setTimeout(() => {
            flower.style.animation = 'float 4s ease-in-out infinite';
        }, 500);
    });
    
    createGoldenRain();
}

// Función para mostrar mensaje
function showMessage() {
    document.getElementById('messageOverlay').style.display = 'flex';
}

// Función para ocultar mensaje
function hideMessage() {
    document.getElementById('messageOverlay').style.display = 'none';
}

// Función para cambiar el diseño del ramo
function changeArrangement() {
    const bouquet = document.getElementById('bouquetContainer');
    bouquet.style.animation = 'bounce 0.5s ease';
    
    setTimeout(() => {
        bouquet.style.animation = '';
        createBouquet();
    }, 500);
}

// Función para crear partículas
function createParticles(rect, colorClass) {
    const particles = document.getElementById('particles');
    const colors = {
        white: ['#ffffff', '#f0f0f0'],
        black: ['#2c2c2c', '#1a1a1a'],
        pink: ['#ff69b4', '#ff1493'],
        gold: ['#ffd700', '#daa520'],
        purple: ['#8a2be2', '#9370db']
    };
    
    const colorSet = colors[colorClass] || colors.pink;
    
    for (let i = 0; i < 12; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = `${rect.left + rect.width / 2}px`;
        particle.style.top = `${rect.top + rect.height / 2}px`;
        particle.style.background = colorSet[Math.floor(Math.random() * colorSet.length)];
        particle.style.animationDuration = `${Math.random() * 2 + 1}s`;
        
        particles.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 3000);
    }
}

// Función para crear lluvia dorada
function createGoldenRain() {
    const particles = document.getElementById('particles');
    
    for (let i = 0; i < 25; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = `${Math.random() * 100}vw`;
            particle.style.animationDuration = `${Math.random() * 3 + 2}s`;
            particle.style.background = '#ffd700';
            particle.style.width = `${Math.random() * 8 + 4}px`;
            particle.style.height = particle.style.width;
            
            particles.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 5000);
        }, i * 100);
    }
}

// Efectos de teclado
document.addEventListener('keydown', function(e) {
    if (e.key === 'a' || e.key === 'A') {
        animateFlowers();
    }
    if (e.key === 'm' || e.key === 'M') {
        showMessage();
    }
});