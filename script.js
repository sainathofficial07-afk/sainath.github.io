const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
const lightbox=document.getElementById('lightbox');const preview=document.getElementById('lightbox-image');const title=document.getElementById('lightbox-title');
document.querySelectorAll('.certificate-image').forEach(button=>button.addEventListener('click',()=>{preview.src=button.dataset.image;preview.alt=button.querySelector('img').alt;title.textContent=button.dataset.title;lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}));
function closePreview(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');preview.src='';document.body.style.overflow='';}
document.querySelector('.lightbox-close').addEventListener('click',closePreview);
lightbox.addEventListener('click',event=>{if(event.target===lightbox)closePreview();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closePreview();});