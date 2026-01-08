// Particles.js - Lightweight Constellation Effect (Theme Aware)

const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');

let particlesArray;
let animationId;
let isDarkMode = document.body.classList.contains('dark-mode');

// Resize Canvas
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let mouse = {
    x: null,
    y: null,
    radius: (canvas.height / 80) * (canvas.width / 80)
}

window.addEventListener('mousemove', (event) => {
    mouse.x = event.x;
    mouse.y = event.y;
});

// Listen for Theme Changes
window.addEventListener('themeChanged', (e) => {
    isDarkMode = e.detail.dark;
    init(); // Re-init particles with new colors
});

// Also check on initial load in case script runs after DOMContentLoaded
if (document.body.classList.contains('dark-mode')) {
    isDarkMode = true;
}

// Create Particle
class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }

    // Draw individual particle
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;

        // Adjust opacity based on theme
        ctx.globalAlpha = isDarkMode ? 0.8 : 0.6;

        ctx.fill();
        ctx.globalAlpha = 1.0;
    }

    // Update particle position
    update() {
        if (this.x > canvas.width || this.x < 0) {
            this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.directionY = -this.directionY;
        }

        // Mouse interaction (repulsion)
        let dx = mouse.x - this.x;
        let dy = mouse.y - this.y;
        let distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < mouse.radius + this.size) {
            if (mouse.x < this.x && this.x < canvas.width - this.size * 10) {
                this.x += 2;
            }
            if (mouse.x > this.x && this.x > this.size * 10) {
                this.x -= 2;
            }
            if (mouse.y < this.y && this.y < canvas.height - this.size * 10) {
                this.y += 2;
            }
            if (mouse.y > this.y && this.y > this.size * 10) {
                this.y -= 2;
            }
        }

        this.x += this.directionX;
        this.y += this.directionY;
        this.draw();
    }
}

// Init
function init() {
    particlesArray = [];
    // Adjust density based on screen size
    let numberOfParticles = (canvas.height * canvas.width) / 15000;

    // Cap particles for performance on mobile
    if (window.innerWidth < 768) {
        numberOfParticles = (canvas.height * canvas.width) / 25000;
    }

    for (let i = 0; i < numberOfParticles; i++) {
        let size = (Math.random() * 2) + 1;
        let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
        let directionX = (Math.random() * 0.4) - 0.2; // Slow animation
        let directionY = (Math.random() * 0.4) - 0.2;

        // DYNAMIC COLORS
        let color;
        if (isDarkMode) {
            // Dark Mode: White or Blue nodes
            color = Math.random() > 0.9 ? '#2d55ff' : '#ffffff';
        } else {
            // Light Mode: Gray or Blue nodes
            color = Math.random() > 0.9 ? '#2d55ff' : '#aaaaaa';
        }

        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
}

// Animation Loop
function animate() {
    animationId = requestAnimationFrame(animate);
    ctx.clearRect(0, 0, innerWidth, innerHeight);

    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
    }
    connect();
}

// Draw lines between close particles
function connect() {
    let opacityValue = 1;
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x))
                + ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));

            if (distance < (canvas.width / 9) * (canvas.height / 9)) {
                opacityValue = 1 - (distance / 15000);

                // Line color changes based on theme
                if (isDarkMode) {
                    ctx.strokeStyle = '#ffffff';
                    ctx.globalAlpha = opacityValue * 0.1; // Faint white lines
                } else {
                    ctx.strokeStyle = '#bbbbcc';
                    ctx.globalAlpha = opacityValue * 0.2; // Faint gray lines
                }

                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
                ctx.globalAlpha = 1.0;
            }
        }
    }
}

// Handle Resize
window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    mouse.radius = ((canvas.height / 80) * (canvas.height / 80));
    init();
});

// Handle Visibility Change (Pause when not looking)
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        cancelAnimationFrame(animationId);
    } else {
        animate();
    }
});

// Start
init();
animate();
