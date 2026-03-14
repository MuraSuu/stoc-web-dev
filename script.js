// Tem que fazer isso tudo pra evitar o problema das imagens ficarem borradas.
// ou pelo menos foi isso que eu vi.
const canvas = document.getElementById("cv-plot");
const dpr = window.devicePixelRatio || 1;
const W = canvas.offsetWidth;
const H = canvas.height;
canvas.width  = W * dpr;
canvas.height = H * dpr;
const ctx = canvas.getContext("2d");
ctx.scale(dpr, dpr);


