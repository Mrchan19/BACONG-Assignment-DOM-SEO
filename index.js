(function () {
  const body = document.body;
  const pageTitle = document.getElementById('pageTitle');
  const themeBtn = document.getElementById('themeBtn');
  const renameBtn = document.getElementById('renameBtn');
  const addGameBtn = document.getElementById('addGameBtn');
  const gameList = document.getElementById('gameList');
  const gameForm = document.getElementById('gameForm');
  const gameInput = document.getElementById('gameInput');
  const charCount = document.getElementById('charCount');
  const feedback = document.getElementById('feedback');
  const year = document.getElementById('year');
  const heroImg = document.getElementById('heroImg');
  const swapImgBtn = document.getElementById('swapImgBtn');

  themeBtn.addEventListener('click', () => {
    body.classList.toggle('light');
    const pressed = themeBtn.getAttribute('aria-pressed') === 'true';
    themeBtn.setAttribute('aria-pressed', String(!pressed));
  });

  renameBtn.addEventListener('click', () => {
    const newTitle = prompt('Rename the main heading to:', pageTitle.textContent || 'PC Gaming 101');
    if (newTitle && newTitle.trim()) {
      pageTitle.textContent = newTitle.trim();
      document.title = `${newTitle.trim()} — Builds, Tips, and Favorite Titles`;
    }
  });

  function addGame(title) {
    const li = document.createElement('li');
    li.dataset.platform = 'PC';
    li.textContent = title;
    gameList.appendChild(li);
  }

  addGameBtn.addEventListener('click', () => {
    const sampleTitles = ['Helldivers 2', 'Hades II', 'Baldur\'s Gate 3'];
    addGame(sampleTitles[Math.floor(Math.random() * sampleTitles.length)]);
  });

  gameForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const value = gameInput.value.trim();
    if (!value) {
      gameInput.setAttribute('aria-invalid', 'true');
      gameInput.focus();
      return;
    }
    addGame(value);
    gameInput.value = '';
    gameInput.removeAttribute('aria-invalid');
  });

  function updateCount() {
    const len = feedback.value.length;
    charCount.textContent = `${len} character${len === 1 ? '' : 's'}`;
  }

  feedback.addEventListener('input', updateCount);
  updateCount();

  year.textContent = String(new Date().getFullYear());

  let swapped = false;
  const IMG_A = {
    src: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=800',
    alt: 'Mechanical keyboard and gaming mouse on a desk'
  };
  const IMG_B = {
    src: 'https://images.unsplash.com/photo-1517602302552-471fe67acf66?w=800',
    alt: 'RGB-lit gaming PC tower with components visible'
  };

  swapImgBtn.addEventListener('click', () => {
    swapped = !swapped;
    const img = swapped ? IMG_B : IMG_A;
    heroImg.src = img.src;
    heroImg.alt = img.alt;
  });
})();
