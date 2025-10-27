// Function to show wishes when button is clicked
function showWishes() {
    const wishes = document.getElementById('wishes');
    if (wishes.style.display === 'block') {
        wishes.style.display = 'none';
    } else {
        wishes.style.display = 'block';
    }
}

// Create confetti effect
function createConfetti() {
    const container = document.querySelector('.container');
    const colors = ['#ff6b6b', '#48dbfb', '#1dd1a1', '#feca57', '#ff9ff3', '#f368e0'];
    
    for (let i = 0; i < 150; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDelay = Math.random() * 5 + 's';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        container.appendChild(confetti);
        
        // Remove confetti after animation completes
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// Add confetti on page load
window.addEventListener('load', () => {
    setTimeout(createConfetti, 1000);
});

// Add confetti on button click
document.querySelector('.wish-button').addEventListener('click', () => {
    createConfetti();
});

// Add mouse move effect
document.addEventListener('mousemove', (e) => {
    const bubbles = document.querySelector('.bubbles');
    const bubble = document.createElement('span');
    const size = Math.random() * 20 + 5;
    
    bubble.style.left = e.pageX + 'px';
    bubble.style.top = e.pageY + 'px';
    bubble.style.width = size + 'px';
    bubble.style.height = size + 'px';
    bubble.style.animationDuration = Math.random() * 3 + 2 + 's';
    
    bubbles.appendChild(bubble);
    
    // Remove bubble after animation
    setTimeout(() => {
        bubble.remove();
    }, 3000);
});

// Add special effect when clicking on the cake
document.querySelector('.cake').addEventListener('click', function() {
    // Add animation class
    this.classList.add('bounce');
    
    // Remove animation class after it completes
    setTimeout(() => {
        this.classList.remove('bounce');
    }, 1000);
    
    // Create extra confetti
    createConfetti();
    
    // Make all flames brighter
    const flames = document.querySelectorAll('.flame, .flame-2, .flame-3');
    flames.forEach(flame => {
        flame.style.boxShadow = '0 0 25px #ff9900, 0 0 50px #ff5500, 0 0 75px #ff3300';
        setTimeout(() => {
            flame.style.boxShadow = '0 0 15px #ff9900, 0 0 30px #ff5500, 0 0 45px #ff3300';
        }, 500);
    });
});

// Add mouseover effect to the cake
document.querySelector('.cake').addEventListener('mouseover', function() {
    this.style.transform = 'scale(1.05)';
    this.style.transition = 'transform 0.3s ease';
});

document.querySelector('.cake').addEventListener('mouseout', function() {
    this.style.transform = 'scale(1)';
});

// Add key press effect for spacebar
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        createConfetti();
    }
});