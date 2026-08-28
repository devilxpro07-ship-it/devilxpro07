const canvas = document.getElementById('binary-canvas');
const ctx = canvas.getContext('2d');
let width, height, columns, drops;

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    columns = Math.floor(width / 16);
    drops = [];
    for (let i = 0; i < columns; i++) {
        drops[i] = Math.random() * -100;
    }
}
window.addEventListener('resize', resize);
resize();

function draw() {
    ctx.fillStyle = 'rgba(10, 14, 10, 0.05)';
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = '#39ff14';
    ctx.font = '16px monospace';
    for (let i = 0; i < drops.length; i++) {
        const char = Math.random() > 0.5 ? '1' : '0';
        const x = i * 16;
        const y = drops[i] * 16;
        ctx.fillText(char, x, y);
        if (y > height && Math.random() > 0.98) {
            drops[i] = 0;
        }
        drops[i] += 0.6 + Math.random() * 0.5;
    }
    requestAnimationFrame(draw);
}
draw();