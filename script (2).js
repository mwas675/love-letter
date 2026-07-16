// ---------- Starfield ----------
  const canvas = document.getElementById('stars');
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize(){
    canvas.width = window.innerWidth;
    canvas.height = document.body.scrollHeight;
    const count = Math.floor((canvas.width * canvas.height) / 9000);
    stars = Array.from({length: count}, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height * 0.75,
      r: Math.random() * 1.4 + 0.3,
      phase: Math.random() * Math.PI * 2,
      speed: 0.01 + Math.random() * 0.02
    }));
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function draw(t){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      const twinkle = reduceMotion ? 1 : (Math.sin(t * s.speed + s.phase) + 1) / 2;
      ctx.globalAlpha = 0.25 + twinkle * 0.75;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = '#fdf6f0';
      ctx.fill();
    });
    ctx.globalAlpha = 1;
    if(!reduceMotion) requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  resize();
  requestAnimationFrame(draw);

  // ---------- Memory notes ----------
  const memories = {
    1: "The first time you laughed at one of my terrible jokes, and I knew I was in trouble.",
    2: "That quiet night we stayed up talking about nothing, until the sky outside turned orange.",
    3: "The way you'd fall asleep mid-sentence, and I'd just sit there thinking how lucky I was.",
    4: "Every small, ordinary moment with you that somehow felt like home."
  };

  const note = document.getElementById('memory-note');
  const noteText = document.getElementById('memory-text');

  document.querySelectorAll('.feather').forEach(f => {
    f.addEventListener('click', (e) => {
      const id = f.getAttribute('data-memory');
      noteText.textContent = memories[id];
      const rect = f.getBoundingClientRect();
      const top = rect.top + window.scrollY + 40;
      let left = rect.left + window.scrollX - 100;
      left = Math.max(16, Math.min(left, window.innerWidth - 316));
      note.style.top = top + 'px';
      note.style.left = left + 'px';
      note.classList.add('visible');
      e.stopPropagation();
    });
  });

  function closeMemory(){
    note.classList.remove('visible');
  }
  document.addEventListener('click', closeMemory);

  // ---------- Final reveal ----------
  function revealFinal(){
    document.getElementById('finalMessage').classList.add('open');
  }