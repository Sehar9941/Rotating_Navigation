const open = document.getElementById('open');
const close = document.getElementById('close');
const container = document.querySelector('.container');

// Debugging tip: add logs to see clicks
open.addEventListener('click', () => {
  console.log('Open clicked');
  container.classList.add('show-nav');
});

close.addEventListener('click', () => {
  console.log('Close clicked');
  container.classList.remove('show-nav');
});
