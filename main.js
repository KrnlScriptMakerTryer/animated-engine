const button = document.getElementById('playRadio');
const radio = document.getElementById('radioStream');
let isPlaying = false;

button.addEventListener('click', () => {
  if (!isPlaying) {
    radio.play();
    button.textContent = 'Pause Mix 102.3';
    isPlaying = true;
  } else {
    radio.pause();
    button.textContent = 'Play Mix 102.3';
    isPlaying = false;
  }
});
