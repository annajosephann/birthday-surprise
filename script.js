// Countdown Timer to October 27
function updateCountdown() {
  const birthday = new Date('2024-10-27T00:00:00');
  const now = new Date();
  const diff = birthday - now;

  const timerElement = document.getElementById('timer');

  if (diff > 0) {
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    timerElement.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
  } else {
    document.getElementById('countdown').innerHTML =
      '<p class="timer">🎉 IT\'S YOUR BIRTHDAY TODAY! 🎉</p>';
  }
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Surprise Reveal
function showSurprise() {
  const surpriseDiv = document.getElementById('surprise');
  const button = document.querySelector('.surprise-btn');

  if (surpriseDiv.classList.contains('hidden')) {
    surpriseDiv.classList.remove('hidden');
    button.textContent = '🎈 Hide Surprise 🎈';
    button.style.background = 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)';

    setTimeout(() => {
      surpriseDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);

    createConfetti();
    playCelebrationSound();
  } else {
    surpriseDiv.classList.add('hidden');
    button.textContent = '🎁 Click for a Surprise 🎁';
    button.style.background = 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)';
  }
}

// Confetti Effect
function createConfetti() {
  const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#ffd93d', '#ff6bcb', '#a8e6cf'];
  const confettiCount = 50;

  for (let i = 0; i < confettiCount; i++) {
    setTimeout(() => {
      const confetti = document.createElement('div');
      confetti.className = 'confetti';
      confetti.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        left: ${Math.random() * 100}%;
        top: -10px;
        opacity: 1;
        transform: rotate(${Math.random() * 360}deg);
        pointer-events: none;
        z-index: 9999;
        border-radius: ${Math.random() > 0.5 ? '50%' : '0'};
      `;
      document.body.appendChild(confetti);

      let pos = -10;
      let rotation = Math.random() * 360;
      const fallSpeed = 2 + Math.random() * 3;
      const rotationSpeed = (Math.random() - 0.5) * 10;
      const drift = (Math.random() - 0.5) * 2;
      let leftPos = parseFloat(confetti.style.left);

      const fall = setInterval(() => {
        pos += fallSpeed;
        rotation += rotationSpeed;
        leftPos += drift;

        confetti.style.top = pos + 'px';
        confetti.style.left = leftPos + '%';
        confetti.style.transform = `rotate(${rotation}deg)`;
        confetti.style.opacity = 1 - (pos / window.innerHeight);

        if (pos > window.innerHeight) {
          clearInterval(fall);
          confetti.remove();
        }
      }, 20);
    }, i * 30);
  }
}

// Sparkle Effect on Title
function addSparkleEffect() {
  const title = document.querySelector('.title');

  setInterval(() => {
    const sparkle = document.createElement('span');
    sparkle.textContent = '✨';
    sparkle.style.cssText = `
      position: absolute;
      font-size: 1.5em;
      animation: sparkle 1s ease-out forwards;
      pointer-events: none;
    `;

    const rect = title.getBoundingClientRect();
    sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
    sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';

    document.body.appendChild(sparkle);
    setTimeout(() => sparkle.remove(), 1000);
  }, 2000);
}

// Floating Hearts
function createFloatingHearts() {
  setInterval(() => {
    const heart = document.createElement('div');
    heart.textContent = '💖';
    heart.style.cssText = `
      position: fixed;
      font-size: 2em;
      left: ${Math.random() * 100}%;
      bottom: -50px;
      opacity: 0.7;
      pointer-events: none;
      z-index: 999;
      animation: floatUp 4s ease-in forwards;
    `;
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 4000);
  }, 3000);
}

// Heart Burst on Mom's Photo
document.addEventListener('DOMContentLoaded', () => {
  const momPhoto = document.querySelector('.mom-photo');
  if (momPhoto) {
    momPhoto.addEventListener('click', () => {
      for (let i = 0; i < 12; i++) {
        const heart = document.createElement('div');
        heart.textContent = '❤️';
        heart.style.cssText = `
          position: fixed;
          font-size: 1.5em;
          pointer-events: none;
          z-index: 9999;
        `;
        const rect = momPhoto.getBoundingClientRect();
        heart.style.left = (rect.left + rect.width / 2) + 'px';
        heart.style.top = (rect.top + rect.height / 2) + 'px';
        document.body.appendChild(heart);

        const angle = (i / 12) * Math.PI * 2;
        const distance = 100;
        const endX = Math.cos(angle) * distance;
        const endY = Math.sin(angle) * distance;

        let progress = 0;
        const animate = setInterval(() => {
          progress += 0.05;
          if (progress >= 1) {
            clearInterval(animate);
            heart.remove();
            return;
          }
          const currentX = endX * progress;
          const currentY = endY * progress;
          heart.style.transform = `translate(${currentX}px, ${currentY}px) scale(${1 - progress})`;
          heart.style.opacity = 1 - progress;
        }, 20);
      }
    });
  }
});

// Play Birthday Song
function playCelebrationSound() {
  const audio = document.getElementById('birthday-audio');
  if (audio) {
    audio.volume = 0.5;
    audio.play().catch(e => console.log('Audio play failed:', e));
  }
}

// Hover Effect on Notes
document.addEventListener('DOMContentLoaded', () => {
  const notes = document.querySelectorAll('.note');
  notes.forEach(note => {
    note.addEventListener('mouseenter', () => {
      note.style.background = 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)';
    });
    note.addEventListener('mouseleave', () => {
      note.style.background = 'white';
    });
  });
});

// Keyboard Shortcut
document.addEventListener('keydown', (e) => {
  if (e.key === 'b' || e.key === 'B') {
    showSurprise();
  }
});

// Sparkle and Heart Effects on Load
window.addEventListener('load', () => {
  addSparkleEffect();
  createFloatingHearts();
});

// Add animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes sparkle {
    0% { opacity: 1; transform: scale(0) rotate(0deg); }
    50% { opacity: 1; transform: scale(1.2) rotate(180deg); }
    100% { opacity: 0; transform: scale(0) rotate(360deg); }
  }
  @keyframes floatUp {
    0% { bottom: -50px; opacity: 0.7; transform: translateX(0) rotate(0deg); }
    100% { bottom: 100%; opacity: 0; transform: translateX(${Math.random() * 100 - 50}px) rotate(360deg); }
  }
`;
document.head.appendChild(style);
