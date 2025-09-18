const images = ['images/1.jpg','images/2.jpg','images/3.jpg']; 
let idx = 0;
const main = document.getElementById('mainImage');
const next = document.getElementById('next');
const prev = document.getElementById('prev');

function show(i){
  idx = (i + images.length) % images.length;
  main.src = images[idx];
}
next.addEventListener('click', ()=> show(idx+1));
prev.addEventListener('click', ()=> show(idx-1));

document.querySelectorAll('.thumb').forEach(t => {
  t.addEventListener('click', e => show(+e.target.dataset.index));
});

const lightbox = document.getElementById('lightbox');
const lightImage = document.getElementById('lightImage');
main.addEventListener('click', ()=> { lightImage.src = main.src; lightbox.classList.remove('hidden'); });
document.getElementById('close').addEventListener('click', ()=> lightbox.classList.add('hidden'));
lightbox.addEventListener('click', e => { if (e.target===lightbox) lightbox.classList.add('hidden'); });