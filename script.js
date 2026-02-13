const mainContent = document.querySelector('.main-content');
const heartContainer = document.querySelector('.heart-container');
const heartFill = document.querySelector('.heart-fill');
const loveCard = document.getElementById('love-card');
const closeButton = document.getElementById('close-button');
const medalLeft = document.querySelector('.medals-container .medal-wrapper:first-of-type');
const medalRight = document.querySelector('.medals-container .medal-wrapper:last-of-type');
const plusSign = document.querySelector('.plus-sign');
const confettiContainer = document.getElementById('confetti-container');

const CHARGE_TARGET = 50;
const CLICK_INCREMENT = 5;
const DECAY_RATE = 12;
const UPDATE_INTERVAL = 50;

let currentCharge = 0;
let isComplete = false;
let decayInterval;
let confettiInterval;


const flowerImages = [
    './assets/1.png',
    './assets/2.png',
    './assets/3.png',
    './assets/4.png',
    './assets/5.png'
];

function dropFlower() {
    const flower = document.createElement('img');
    
    const randomFlowerSrc = flowerImages[Math.floor(Math.random() * flowerImages.length)];
    flower.src = randomFlowerSrc;
    
    flower.className = 'falling-flower';

    const startX = Math.random() * window.innerWidth;
    flower.style.left = startX + 'px';
    flower.style.top = '-50px';
    
    confettiContainer.appendChild(flower);

    const duration = Math.random() * 4 + 5; 
    const endY = window.innerHeight + 50; 
    const endRotation = (Math.random() - 0.5) * 720; 

    gsap.to(flower, {
        y: endY,
        rotation: endRotation,
        duration: duration,
        ease: 'power1.in', 
        onComplete: () => flower.remove()
    });
}


function startFlowers() {
    if (!confettiInterval) {
        confettiInterval = setInterval(dropFlower, 200);
    }
}

function stopFlowers() {
    clearInterval(confettiInterval);
    confettiInterval = null;
    confettiContainer.innerHTML = '';
}

function updateMedalPositions() {
    const progress = currentCharge / CHARGE_TARGET;
    const maxMovement = 68;
    const movement = progress * maxMovement;
    medalLeft.style.transform = `translateX(${movement}px)`;
    medalRight.style.transform = `translateX(${-movement}px)`;
    plusSign.style.opacity = 1 - progress;
}

function updateHeartVisual() {
    const progressPercent = (currentCharge / CHARGE_TARGET) * 100;
    const insetTop = Math.max(0, 100 - progressPercent);
    heartFill.style.clipPath = `inset(${insetTop}% 0 0 0)`;
    updateMedalPositions();
}

function completeChallenge() {
    isComplete = true;
    clearInterval(decayInterval);
    heartFill.style.clipPath = `inset(0% 0 0 0)`;
    mainContent.classList.add('hidden');
    loveCard.classList.add('visible');
    startFlowers(); 
}

function decayCharge() {
    if (isComplete) return;
    const decayAmount = (DECAY_RATE * UPDATE_INTERVAL) / 1000;
    currentCharge = Math.max(0, currentCharge - decayAmount);
    updateHeartVisual();
}

function resetGame() {
    isComplete = false;
    currentCharge = 0;
    stopFlowers(); 
    setTimeout(() => {
        updateHeartVisual();
    }, 100);
    loveCard.classList.remove('visible');
    mainContent.classList.remove('hidden');
    clearInterval(decayInterval);
    decayInterval = setInterval(decayCharge, UPDATE_INTERVAL);
}

function handleInteraction() {
    if (isComplete) return;
    currentCharge = Math.min(CHARGE_TARGET, currentCharge + CLICK_INCREMENT);
    updateHeartVisual();

    heartContainer.classList.add('clicked');
    setTimeout(() => heartContainer.classList.remove('clicked'), 100);

    if (currentCharge >= CHARGE_TARGET) {
        completeChallenge();
    }
}

heartContainer.addEventListener('mousedown', (event) => {
    event.preventDefault();
});

heartContainer.addEventListener('click', (event) => {
    event.stopPropagation();
    handleInteraction();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !isComplete) {
        event.preventDefault();
        handleInteraction();
    }
});

closeButton.addEventListener('click', (event) => {
    event.stopPropagation();
    resetGame();
});

resetGame();

document.addEventListener('contextmenu', function (e) {
    e.preventDefault();
});

document.addEventListener('keydown', function (e) {
    if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && e.key === 'I') || (e.ctrlKey && e.key === 'u')) {
        e.preventDefault();
    }
});