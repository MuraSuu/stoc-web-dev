// Tem que fazer isso tudo pra evitar o problema das imagens ficarem borradas.
// ou pelo menos foi isso que eu vi.
const canvas = document.getElementById("cv-plot");
const ctx = canvas.getContext("2d");

if(!ctx) 
{
    alert("2d canvas not supported");
}

const dpr = window.devicePixelRatio || 1;
const W = canvas.offsetWidth;
const H = canvas.height;

console.log("W: " + W + " H: "+ H)

canvas.width  = W * dpr;
canvas.height = H * dpr;

const w = canvas.width;
const h = canvas.height;

console.log("W: " + w + " H: "+ h)

const gridSize = 50; // Size of each cell in pixels

const rows = H / gridSize;  
const cols = W / gridSize;

for (let y = gridSize; y < H; y += gridSize) {  
    ctx.beginPath(); // Start a new path  
    ctx.moveTo(0, y); // Move pen to (left edge, current y)  
    ctx.lineTo(W, y); // Draw line to (right edge, current y)  
    ctx.stroke(); // Render the line  
}

// Draw vertical lines  
for (let x = gridSize; x < W; x += gridSize) {  
    ctx.beginPath();  
    ctx.moveTo(x, 0); // Move pen to (current x, top edge)  
    ctx.lineTo(x, H); // Draw line to (current x, bottom edge)  
    ctx.stroke();  
}  

const plotW = W
const plotH = H;

const sigma = 0.5;
const T = 10, n = 500;
const dt = T / n;
const xs = [0]; // X(0) = 0

function randn() 
{
    const u = 1 - Math.random();
    const v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

for (let i = 1; i <= n; i++) 
{
    const x_prev = xs[i - 1];
    const dW = Math.sqrt(dt) * randn(); // incremento Browniano
    xs.push(x_prev + sigma * dW);
}

// Escala
const xMin = 0, xMax = T;
const yMin = Math.min(...xs);
const yMax = Math.max(...xs) ;
const px = x => ((x - xMin) / (xMax - xMin)) * plotW;
const py = y => ((yMax - y) / (yMax - yMin)) * plotH;

// Gerando o processo.
// Euler-Maruyama: X(t+dt) = X(t) + σ√dt·Z

ctx.strokeStyle = '#cc703a';
ctx.lineWidth = 1.8;

ctx.beginPath();
ctx.moveTo(px(0), py(xs[0]));  // ← começa sem desenhar
for (let i = 1; i <= n; i++) {
    ctx.lineTo(px(i * dt), py(xs[i]));  // ← vai conectando
}
ctx.stroke(); 