let moveInterval;
const image = document.getElementById('Image');
const speed = 2;

function moveImage() {
  if (moveInterval) return;

  moveInterval = setInterval(() => {
    let currentPosition = parseInt(image.style.left) || 0;
    image.style.left = (currentPosition + speed) + 'px';
  }, 10);
}

function stopImage() {
  clearInterval(moveInterval);
  moveInterval = null;
}