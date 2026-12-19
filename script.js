
const header=document.getElementById('header');
window.addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>60));
const burger=document.querySelector('.burger'),navLinks=document.getElementById('navLinks');
burger.addEventListener('click',()=>navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navLinks.classList.remove('open')));

// Reveal on scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Lightbox
const lb=document.getElementById('lightbox'),lbImg=document.getElementById('lbImg'),lbCap=document.getElementById('lbCap');
document.querySelectorAll('[data-lightbox]').forEach(el=>el.addEventListener('click',()=>{
  lbImg.src=el.querySelector('img').src;lbCap.textContent=el.dataset.cap||'';
  lb.classList.add('open');document.body.style.overflow='hidden';
}));
document.getElementById('lbClose').addEventListener('click',closeLB);
lb.addEventListener('click',e=>{if(e.target===lb)closeLB()});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLB()});
function closeLB(){lb.classList.remove('open');document.body.style.overflow=''}

// Contact form
document.getElementById('contactForm').addEventListener('submit',e=>{
  e.preventDefault();
  const btn=e.target.querySelector('button');
  btn.textContent='تم الإرسال بنجاح ✓';btn.style.background='#2e7d4f';btn.style.color='#fff';
  setTimeout(()=>{btn.textContent='إرسال الطلب';btn.style.background='';btn.style.color='';e.target.reset()},3500);
});

// Counter animation
const counters=document.querySelectorAll('.count');
const cio=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;const el=e.target,end=+el.dataset.end;let cur=0;
  const step=()=>{cur+=Math.max(1,Math.ceil(end/60));if(cur>=end)cur=end;el.textContent=cur.toLocaleString('ar-EG');if(cur<end)requestAnimationFrame(step)};
  step();cio.unobserve(el);
}),{threshold:.5});
counters.forEach(c=>cio.observe(c));
