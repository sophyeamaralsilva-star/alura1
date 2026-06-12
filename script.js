// Função para calcular o ângulo do mouse em relação aos olhos
function calcularAngulo(olho, mouseX, mouseY) {
    const rect = olho.getBoundingClientRect();
    const olhoX = rect.left + rect.width / 2;
    const olhoY = rect.top + rect.height / 2;
    
    const anguloRad = Math.atan2(mouseY - olhoY, mouseX - olhoX);
    const anguloDeg = Math.atan2(mouseY - olhoY, mouseX - olhoX);
    
    return anguloRad;
}

// Função para mover a pupila
function moverPupila(pupil, angulo, distancia = 10) {
    const x = Math.cos(angulo) * distancia;
    const y = Math.sin(angulo) * distancia;
    
    pupil.style.transform = `translate(${x}px, ${y}px)`;
}

// Obter todos os olhos
const olhos = document.querySelectorAll('.eye');
const pupilas = document.querySelectorAll('.pupil');

// Event listener para movimento do mouse
document.addEventListener('mousemove', (event) => {
    const mouseX = event.clientX;
    const mouseY = event.clientY;
    
    olhos.forEach((olho, index) => {
        const pupila = pupilas[index];
        const angulo = calcularAngulo(olho, mouseX, mouseY);
        moverPupila(pupila, angulo);
    });
});

// Event listener para movimento do toque (mobile)
document.addEventListener('touchmove', (event) => {
    const touch = event.touches[0];
    const mouseX = touch.clientX;
    const mouseY = touch.clientY;
    
    olhos.forEach((olho, index) => {
        const pupila = pupilas[index];
        const angulo = calcularAngulo(olho, mouseX, mouseY);
        moverPupila(pupila, angulo);
    });
});

// Reset das pupilas quando o mouse sai da tela
document.addEventListener('mouseleave', () => {
    pupilas.forEach(pupila => {
        pupila.style.transform = 'translate(0, 0)';
    });
});

// Animação inicial
window.addEventListener('load', () => {
    const monalisaContainer = document.querySelector('.monalisa-container');
    monalisaContainer.style.animation = 'slideIn 0.8s ease-out';
});

// Adicionar animação de entrada
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: scale(0.8) rotateY(10deg);
        }
        to {
            opacity: 1;
            transform: scale(1) rotateY(0);
        }
    }
`;
document.head.appendChild(style);