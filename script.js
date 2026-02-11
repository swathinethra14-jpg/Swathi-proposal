const canvas = document.getElementById('heartCanvas');
const ctx = canvas.getContext('2d');

let hearts = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Heart {
    constructor() {
        this.reset();
    }

    reset() {
        this.x = Math.random() * canvas.width;
        this.y = -20;
        this.size = Math.random() * 15 + 10;
        this.speed = Math.random() * 3 + 2;
        this.wind = Math.random() * 2 - 1;
        this.opacity = Math.random() * 0.5 + 0.5;
    }

    draw() {
        ctx.fillStyle = `rgba(255, 64, 129, ${this.opacity})`;
        ctx.font = `${this.size}px serif`;
        ctx.fillText('❤️', this.x, this.y);
    }

    update() {
        this.y += this.speed;
        this.x += this.wind;
        if (this.y > canvas.height) {
            this.reset();
        }
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach(heart => {
        heart.update();
        heart.draw();
    });
    requestAnimationFrame(animate);
}

function moveButton() {
    const noBtn = document.getElementById('noButton');
    const x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
    const y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
}

function showMemories() {
    // Hide proposal, show memories
    document.getElementById('proposal-section').classList.add('hidden');
    document.getElementById('memory-section').classList.remove('hidden');
    document.body.style.backgroundColor = "#fce4ec";

    // Start Heart Rain
    for (let i = 0; i < 50; i++) {
        hearts.push(new Heart());
    }
    animate();
}