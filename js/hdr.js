/* Reveal 3.8 and KaTeX are the local copies from the supplied template. */
const slides = document.querySelector('.reveal .slides');
const isPrint = /print-pdf/i.test(window.location.search);
if (isPrint) {
  const printStyle = document.createElement('link');
  printStyle.rel = 'stylesheet';
  printStyle.href = 'css/print/pdf.css';
  document.head.appendChild(printStyle);
  for (const anchor of slides.querySelectorAll('a[href^="#/"]')) {
    anchor.setAttribute('href', '#' + anchor.getAttribute('href').slice(2));
  }
}

renderMathInElement(slides, {
  delimiters: [
    { left: '\\[', right: '\\]', display: true },
    { left: '\\(', right: '\\)', display: false }
  ],
  ignoredTags: ['script', 'style', 'textarea', 'pre', 'code', 'aside']
});

const audioButtons = [...slides.querySelectorAll('button[data-audio]')];

function resetAudio() {
  for (const button of audioButtons) {
    const audio = document.getElementById(button.dataset.audio);
    if (!audio.paused) audio.pause();
    audio.currentTime = 0;
  }
}

for (const button of audioButtons) {
  const audio = document.getElementById(button.dataset.audio);
  const icon = button.querySelector('.play');
  function updatePlayback() {
    button.setAttribute('aria-pressed', String(!audio.paused));
    icon.textContent = audio.paused ? '▶' : 'Ⅱ';
  }
  audio.addEventListener('play', updatePlayback);
  audio.addEventListener('pause', updatePlayback);
  audio.addEventListener('ended', updatePlayback);
  button.addEventListener('click', async () => {
    if (!audio.paused) {
      audio.pause();
      return;
    }
    resetAudio();
    try {
      await audio.play();
    } catch {
      document.getElementById('audio-status').textContent =
        'This clip could not be played. The project page below also hosts the examples.';
    }
  });
}

Reveal.addEventListener('slidechanged', resetAudio);
Reveal.initialize({
  width: 1280,
  height: 720,
  margin: 0,
  minScale: 0.1,
  maxScale: 2,
  center: false,
  controls: false,
  progress: true,
  history: true,
  slideNumber: false,
  pdfSeparateFragments: false,
  pdfMaxPagesPerSlide: 1,
  transition: 'none',
  defaultTiming: 0,
  dependencies: [
    { src: 'plugin/notes/notes.js', async: true }
  ]
});
