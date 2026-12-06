// 1. ブラウザで電子音を鳴らす関数
function playSynthSound(freq) {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  const ctx = new AudioCtx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sawtooth'; // ちょっとレトロでザラッとした音
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(freq * 0.6, ctx.currentTime + 0.18);

  gain.gain.setValueAtTime(0.08, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + 0.18);
}

// 2. 画面下のログ窓に文字をタイプライター風に表示する関数
const logWindow = document.getElementById('log-window');
function updateLog(text) {
  logWindow.textContent = "> " + text;
}

// 3. すべてのステッカーを「ドラッグ移動」＆「クリック反応」させる
const stickers = document.querySelectorAll('.sticker');
let topZIndex = 10;

stickers.forEach(sticker => {
  let isDragging = false;
  let hasMoved = false;
  let offsetX = 0;
  let offsetY = 0;

  sticker.addEventListener('mousedown', (e) => {
    isDragging = true;
    hasMoved = false;
    topZIndex++;
    sticker.style.zIndex = topZIndex;

    offsetX = e.clientX - sticker.offsetLeft;
    offsetY = e.clientY - sticker.offsetTop;
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    hasMoved = true;
    sticker.style.left = (e.clientX - offsetX) + 'px';
    sticker.style.top = (e.clientY - offsetY) + 'px';
  });

  document.addEventListener('mouseup', () => {
    if (!isDragging) return;
    isDragging = false;

    // ドラッグではなく「クリック」だったときだけ音とメッセージを発動！
    if (!hasMoved) {
      const freq = Number(sticker.dataset.sound) || 440;
      const msg = sticker.dataset.msg || "？？？";
      playSynthSound(freq);
      updateLog(msg);

      // 目玉をクリックしたときだけ画面の色を反転バグさせる
      if (sticker.id === 'glitch-eye') {
        document.body.classList.toggle('glitch-mode');
      }
    }
  });
});

// 4. おまけ：マウスを動かすと謎の軌跡（トレイル）がふわっと残る仕掛け
document.addEventListener('mousemove', (e) => {
  if (Math.random() > 0.3) return; // 粒子の量を調整
  const spark = document.createElement('div');
  spark.textContent = ['✦', '・', '×', '░'][Math.floor(Math.random() * 4)];
  spark.style.position = 'fixed';
  spark.style.left = e.clientX + 'px';
  spark.style.top = e.clientY + 'px';
  spark.style.color = '#ff77aa';
  spark.style.fontSize = '12px';
  spark.style.pointerEvents = 'none';
  spark.style.transition = 'opacity 0.6s, transform 0.6s';
  document.body.appendChild(spark);

  requestAnimationFrame(() => {
    spark.style.opacity = '0';
    spark.style.transform = 'translateY(-15px)';
  });

  setTimeout(() => spark.remove(), 600);
});
