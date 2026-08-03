document.addEventListener('DOMContentLoaded', () => {
  const heartButton = document.getElementById('open-next');
  const body = document.body;
  const memoriesSection = document.getElementById('memories');
  const memoryImage = document.getElementById('memory-image');
  const memoryCaption = document.getElementById('memory-caption');
  const progressDots = document.getElementById('progress-dots');
  const progressText = document.getElementById('progress-text');
  const prevButton = document.getElementById('prev-memory');
  const nextButton = document.getElementById('next-memory');
  const photoCard = document.getElementById('photo-card');
  const openLetterButton = document.getElementById('open-letter');
  const letterText = document.getElementById('letter-text');
  const musicToggle = document.getElementById('music-toggle');
  const backgroundMusic = document.getElementById('background-music');
  const finalSection = document.getElementById('final-section');

  const letterMessage = `
<strong>My dearest love,</strong>
You are the softest light in my life, the sweetest melody in my heart, and the reason my days feel warmer and brighter. I hope this birthday brings you all the joy you deserve, because you deserve the world and more.

Thank you for every laugh, every tender moment, and every memory we have made together. I love you more than words can say, and I will always choose you, always.

Happy Birthday, my love. 💖
`;

  const memories = [
    {
      src: 'assets/photo1.jpg',
      caption: 'The little moments with you are the ones I treasure most.'
    },
    {
      src: 'assets/photo2.jpg',
      caption: 'Every laugh with you feels like a soft spark in the dark.'
    },
    {
      src: 'assets/photo3.jpg',
      caption: 'Your love turns ordinary days into something beautifully unforgettable.'
    },
    {
      src: 'assets/photo4.jpg',
      caption: 'A gentle reminder that my favorite place is always beside you.'
    },
    {
      src: 'assets/photo5.jpg',
      caption: 'Sweet memories, warm hearts, and a love that keeps glowing.'
    },
    {
      src: 'assets/photo6.jpg',
      caption: 'Forever feels brighter when I get to share it with you.'
    },
    {
      src: 'assets/photo7.jpg',
      caption: 'A beautiful memory made brighter by your smile.'
    },
    {
      src: 'assets/photo8.jpg',
      caption: 'Some moments stay in my heart forever.'
    },
    {
      src: 'assets/photo9.jpg',
      caption: 'Love grows softer and sweeter with every memory we share.'
    },
    {
      src: 'assets/photo10.jpg',
      caption: 'A little piece of joy that I will always hold close.'
    },
    {
      src: 'assets/photo11.jpg',
      caption: 'The kind of love that feels timeless and true.'
    },
    {
      src: 'assets/photo12.jpg',
      caption: 'Every glance with you feels like a cherished dream.'
    },
    {
      src: 'assets/photo13.jpg',
      caption: 'And still, my favorite memory is the one I am making with you.'
    }
  ];

  let currentIndex = 0;
  let autoplayTimer;

  if (heartButton && memoriesSection) {
    heartButton.addEventListener('click', () => {
      heartButton.classList.add('clicked');
      heartButton.setAttribute('aria-pressed', 'true');

      body.classList.add('transitioning');

      window.setTimeout(() => {
        body.classList.remove('transitioning');
        body.classList.add('show-memories');

        window.requestAnimationFrame(() => {
          memoriesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      }, 700);
    });
  }

  function renderDots() {
    if (!progressDots) return;

    progressDots.innerHTML = memories
      .map((_, index) => {
        const isActive = index === currentIndex;
        return `<button class="progress-dot ${isActive ? 'active' : ''}" data-index="${index}" aria-label="Go to memory ${index + 1}"></button>`;
      })
      .join('');

    progressDots.querySelectorAll('.progress-dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        const targetIndex = Number(dot.getAttribute('data-index'));
        showMemory(targetIndex);
      });
    });
  }

  function updateProgress() {
    if (progressText) {
      progressText.textContent = `${currentIndex + 1} / ${memories.length}`;
    }
  }

  function startAutoplay() {
    clearInterval(autoplayTimer);
    autoplayTimer = window.setInterval(() => {
      showMemory(currentIndex + 1);
    }, 5000);
  }

  function showMemory(index) {
    const nextIndex = (index + memories.length) % memories.length;
    const targetMemory = memories[nextIndex];

    if (!memoryImage || !memoryCaption) return;

    memoryImage.classList.remove('visible');

    window.setTimeout(() => {
      currentIndex = nextIndex;
      memoryImage.src = targetMemory.src;
      memoryImage.alt = targetMemory.caption;
      memoryCaption.textContent = targetMemory.caption;
      updateProgress();
      renderDots();
      memoryImage.classList.add('visible');
      startAutoplay();
    }, 180);
  }

  if (prevButton && nextButton && memoryImage && memoryCaption) {
    prevButton.addEventListener('click', () => showMemory(currentIndex - 1));
    nextButton.addEventListener('click', () => showMemory(currentIndex + 1));
  }

  if (photoCard) {
    photoCard.addEventListener('click', (event) => {
      if (event.target.closest('button')) return;
      showMemory(currentIndex + 1);
    });
  }

  if (openLetterButton && letterText) {
    letterText.innerHTML = letterMessage;

    openLetterButton.addEventListener('click', () => {
      openLetterButton.classList.add('opened');
      openLetterButton.setAttribute('aria-pressed', 'true');
    });
  }

  if (musicToggle && backgroundMusic) {
    musicToggle.addEventListener('click', async () => {
      if (backgroundMusic.paused) {
        try {
          await backgroundMusic.play();
          musicToggle.classList.add('playing');
          musicToggle.setAttribute('aria-pressed', 'true');
        } catch (error) {
          musicToggle.classList.remove('playing');
          musicToggle.setAttribute('aria-pressed', 'false');
        }
      } else {
        backgroundMusic.pause();
        musicToggle.classList.remove('playing');
        musicToggle.setAttribute('aria-pressed', 'false');
      }
    });
  }

  if (finalSection) {
    const hearts = ['❤', '❣', '💗'];
    const floatingLayer = document.createElement('div');
    floatingLayer.className = 'floating-hearts final-hearts';
    floatingLayer.setAttribute('aria-hidden', 'true');

    hearts.forEach((heart, index) => {
      const span = document.createElement('span');
      span.className = `heart heart-${index + 1}`;
      span.textContent = heart;
      floatingLayer.appendChild(span);
    });

    finalSection.appendChild(floatingLayer);
  }

  updateProgress();
  renderDots();
  showMemory(0);
  startAutoplay();
});
