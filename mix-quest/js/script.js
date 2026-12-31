const slots = document.querySelectorAll('.drink-slot');
let hideTimer;

function showLabel(slot) {
  clearTimeout(hideTimer);
  slots.forEach(s => s.querySelector('.drink-label').classList.remove('visible'));

  const label = slot.querySelector('.drink-label');
  label.textContent = slot.dataset.name;
  label.classList.add('visible');

  // se oculta después de 2 segundos
  hideTimer = setTimeout(() => label.classList.remove('visible'), 2000);
}

slots.forEach(slot => slot.addEventListener('click', () => showLabel(slot)));

// Shaker: cóctel aleatorio
document.getElementById('shaker').addEventListener('click', () => {
  showLabel(slots[Math.floor(Math.random() * slots.length)]);
});