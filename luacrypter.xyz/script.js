// Custom Cursor
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');

let mouseX = 0, mouseY = 0;
let cursorX = 0, cursorY = 0;
let followerX = 0, followerY = 0;

const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

if (!isTouchDevice) {
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        // Main cursor follows immediately
        cursorX += (mouseX - cursorX) * 0.2;
        cursorY += (mouseY - cursorY) * 0.2;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        // Follower trails behind
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        cursorFollower.style.left = followerX + 'px';
        cursorFollower.style.top = followerY + 'px';

        requestAnimationFrame(animateCursor);
    }

    animateCursor();

    // Hover effects
    const interactiveElements = document.querySelectorAll('a, button, .skill');
    
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    // Click effect
    document.addEventListener('mousedown', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(0.8)';
    });

    document.addEventListener('mouseup', () => {
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
    });
}

// Magnetic effect for links
const linkCards = document.querySelectorAll('.link-card');

linkCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        card.style.transform = `translate(${x * 0.05}px, ${y * 0.05}px) scale(1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});

// Parallax effect for background blobs
document.addEventListener('mousemove', (e) => {
    const blobs = document.querySelectorAll('.bg-blob');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    blobs.forEach((blob, index) => {
        const speed = (index + 1) * 20;
        const xOffset = (x - 0.5) * speed;
        const yOffset = (y - 0.5) * speed;
        blob.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    });
});

// Stagger animation for skills
const skills = document.querySelectorAll('.skill');
skills.forEach((skill, index) => {
    skill.style.opacity = '0';
    skill.style.transform = 'translateY(20px)';
    setTimeout(() => {
        skill.style.transition = 'all 0.5s ease';
        skill.style.opacity = '1';
        skill.style.transform = 'translateY(0)';
    }, 600 + (index * 100));
});

// Random floating particles
function createParticle() {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: fixed;
        width: ${Math.random() * 4 + 2}px;
        height: ${Math.random() * 4 + 2}px;
        background: rgba(99, 102, 241, ${Math.random() * 0.5 + 0.2});
        border-radius: 50%;
        pointer-events: none;
        z-index: 0;
        left: ${Math.random() * 100}vw;
        top: 100vh;
        animation: floatUp ${Math.random() * 10 + 10}s linear forwards;
    `;
    
    document.body.appendChild(particle);
    
    setTimeout(() => particle.remove(), 20000);
}

// Add particle animation style
const style = document.createElement('style');
style.textContent = `
    @keyframes floatUp {
        to {
            transform: translateY(-110vh) translateX(${Math.random() * 100 - 50}px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Create particles periodically
setInterval(createParticle, 800);

// Typewriter effect for tagline
const tagline = document.querySelector('.tagline');
const originalText = tagline.textContent;
tagline.textContent = '';

let charIndex = 0;
function typeWriter() {
    if (charIndex < originalText.length) {
        tagline.textContent += originalText.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 50);
    }
}

setTimeout(typeWriter, 400);

// Music Player
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicPlayer = document.querySelector('.music-player');
const playingIcon = musicToggle.querySelector('.playing');
const pausedIcon = musicToggle.querySelector('.paused');

let isPlaying = false;

// Try to auto-play on load
document.addEventListener('DOMContentLoaded', () => {
    // Small delay to ensure user interaction context in some browsers
    setTimeout(() => {
        bgMusic.volume = 0.3;
        bgMusic.play().then(() => {
            isPlaying = true;
            playingIcon.style.display = 'block';
            pausedIcon.style.display = 'none';
            musicPlayer.classList.remove('paused');
        }).catch(err => {
            // Auto-play blocked, wait for user interaction
            console.log('Auto-play blocked, waiting for interaction');
        });
    }, 100);
});

musicToggle.addEventListener('click', () => {
    if (isPlaying) {
        bgMusic.pause();
        isPlaying = false;
        playingIcon.style.display = 'none';
        pausedIcon.style.display = 'block';
        musicPlayer.classList.add('paused');
    } else {
        bgMusic.play().catch(err => console.log('Audio play failed:', err));
        isPlaying = true;
        playingIcon.style.display = 'block';
        pausedIcon.style.display = 'none';
        musicPlayer.classList.remove('paused');
    }
});

// Add music toggle to hover effects for custom cursor
if (!isTouchDevice) {
    musicToggle.addEventListener('mouseenter', () => cursor.classList.add('hover'));
    musicToggle.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
}

// Easter egg - konami code
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        document.body.style.animation = 'rainbow 2s infinite';
        const rainbowStyle = document.createElement('style');
        rainbowStyle.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
        document.head.appendChild(rainbowStyle);
    }
});
