document.addEventListener('DOMContentLoaded', () => {

    // Get all screens
    const screens = {
        countdown: document.getElementById('countdown'),
        welcome: document.getElementById('welcome'),
        cake: document.getElementById('cake-screen'),
        balloons: document.getElementById('balloon-screen'),
        gallery: document.getElementById('gallery-screen'),
        message: document.getElementById('message-screen'),
        final: document.getElementById('final-screen')
    };

    // Get all buttons
    const buttons = {
        start: document.getElementById('start-btn'),
        light: document.getElementById('light-btn'),
        pop: document.getElementById('pop-btn'),
        gallery: document.getElementById('gallery-btn'),
        message: document.getElementById('message-btn'),
        final: document.getElementById('final-btn'),
        replay: document.getElementById('replay-btn')
    };

    // Other elements
    const countdownText = document.getElementById('countdown-text');
    const flame = document.getElementById('flame');
    const cakeH1 = document.getElementById('cake-h1');
    const balloons = document.querySelectorAll('.balloon');
    const confettiContainer = document.getElementById('confetti-container');
    const photos = document.querySelectorAll('.photo-card');

    let poppedBalloons = 0;
    let swipedPhotos = 0;

    // Function to switch screens
    function showScreen(screenId) {
        Object.values(screens).forEach(screen => {
            screen.classList.remove('active');
        });
        if (screens[screenId]) {
            screens[screenId].classList.add('active');
        }
    }
    
    // Function to create confetti
    function createConfetti() {
        for (let i = 0; i < 50; i++) {
            const confetti = document.createElement('div');
            confetti.classList.add('confetti');
            confetti.style.left = `${Math.random() * 100}vw`;
            confetti.style.animationDelay = `${Math.random() * 3}s`;
            if (i % 2 === 0) {
                 confetti.style.width = '7px';
                 confetti.style.height = '15px';
            }
            confettiContainer.appendChild(confetti);
        }
    }

    // --- Countdown Logic ---
    let count = 3;
    const countdownInterval = setInterval(() => {
        count--;
        if (count > 0) {
            countdownText.textContent = count;
        } else if (count === 0) {
            countdownText.textContent = "Go!";
        } else {
            clearInterval(countdownInterval);
            showScreen('welcome');
        }
    }, 1000);

    // --- Button Event Listeners ---
    buttons.start.addEventListener('click', () => showScreen('cake'));

    buttons.light.addEventListener('click', () => {
        flame.classList.add('lit');
        buttons.light.classList.add('hidden');
        cakeH1.classList.remove('hidden');
        buttons.pop.classList.remove('hidden');
        createConfetti(); 
    });

    buttons.pop.addEventListener('click', () => showScreen('balloons'));
    buttons.gallery.addEventListener('click', () => showScreen('gallery'));
    buttons.message.addEventListener('click', () => showScreen('message'));
    buttons.final.addEventListener('click', () => showScreen('final'));
    buttons.replay.addEventListener('click', () => location.reload());

    // --- Balloon Popping Logic ---
    balloons.forEach(balloon => {
        balloon.addEventListener('click', () => {
            if (!balloon.classList.contains('popped')) {
                balloon.classList.add('popped');
                const word = balloon.getAttribute('data-word');
                const wordElement = document.createElement('div');
                wordElement.classList.add('balloon-word');
                wordElement.textContent = word;
                balloon.parentElement.appendChild(wordElement);
                wordElement.style.left = `${balloon.offsetLeft + balloon.offsetWidth / 2}px`;
                wordElement.style.bottom = '80px'; 
                poppedBalloons++;
                if (poppedBalloons === balloons.length) {
                    buttons.gallery.classList.remove('hidden');
                }
            }
        });
    });

    // --- Photo Gallery Logic (Swiping) ---
    const photoArray = Array.from(photos).reverse(); 
    
    photoArray.forEach((photo) => {
        photo.addEventListener('click', () => {
            if (!photo.classList.contains('swiped')) {
                 photo.classList.add('swiped');
                 swipedPhotos++;
                 if (swipedPhotos === photos.length) {
                     setTimeout(() => {
                         buttons.message.classList.remove('hidden');
                     }, 500);
                 }
            }
        });
    });

});