const observer=new IntersectionObserver((entries)=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('show')})},{threshold:.08});
document.querySelectorAll('.section,.project,.timeline-item').forEach(el=>{el.style.opacity='0';el.style.transform='translateY(16px)';el.style.transition='opacity .7s ease,transform .7s ease';observer.observe(el)});
const style=document.createElement('style');style.textContent='.show{opacity:1!important;transform:translateY(0)!important}';document.head.appendChild(style);
