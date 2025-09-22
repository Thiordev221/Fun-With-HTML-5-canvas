const canvas = document.querySelector('#draw');

const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
// console.log(ctx);
// ctx.strokeStyle = '#ff0000ff';
ctx.lineJoin = 'round';
ctx.lineCap = 'round';
ctx .lineWidth = '1';


let arret = false;
let lastX = 0;
let lastY = 0;
let hue = 0;
let direction = true;


function draw(e){
    if(!arret) return;
    ctx.strokeStyle = `hsl(${hue}, 50%, 50%)`;
    console.log(e);
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
  // go to
    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
    [lastX, lastY] = [e.offsetX, e.offsetY];

    if(ctx.lineWidth > 100 || ctx.lineWidth <= 1){
        direction = !direction;
    }

    if(direction){
        ctx.lineWidth++;
    }else{
        ctx.lineWidth--;
    }

  hue++;
  if(hue >= 360){
    hue = 0;
  }

}

canvas.addEventListener('mousedown',(e) =>{
    arret = true;
    [lastX, lastY] = [e.offsetX, e.offsetY];
});
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup',()=> arret = false);
canvas.addEventListener('mouseout',()=> arret = false);
