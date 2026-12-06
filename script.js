// ドラッグ移動の基本プログラム（さっきと同じ仕組みで、どのパーツもぐにゃっと動かせる）
const draggables = document.querySelectorAll('.draggable');
let topZ = 10;

draggables.forEach(el => {
  let isDragging = false;
  let startX, startY;

  el.addEventListener('mousedown', (e) => {
    isDragging = true;
    topZ++;
    el.style.zIndex = topZ;
    startX = e.clientX - el.offsetLeft;
    startY = e.clientY - el.offsetTop;
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    el.style.left = (e.clientX - startX) + 'px';
    el.style.top = (e.clientY - startY) + 'px';
  });

  document.addEventListener('mouseup', () => {
    isDragging = false;
  });
});
