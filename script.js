//fitur Dropdown
const toggle = document.getElementById('nav_toggle');
const dropdown = document.querySelector('.dropdown');
const nav = document.querySelector('.nav');
const links = document.querySelectorAll('.dropdown a');

links.forEach(link => {
  link.addEventListener('click', () => {
    toggle.checked = false;
  });
});

//fitur Tabs
const sTombol = document.querySelector('.tabs-skill')
    
sTombol.addEventListener('click', (e) => {
  const tombol = e.target.closest('.tombol-tab');
  if(!tombol) return;
  
  document.querySelectorAll('.tombol-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.isi-tab').forEach(i => i.classList.remove('active'));
  
  tombol.classList.add('active');
  const idTujuan = tombol.dataset.target;
  document.getElementById(idTujuan).classList.add('active')
});

// fitur dark/light mode
const uMode = document.querySelector('#themeToggle');
const icon = document.querySelector('#icon');
const uImg = document.querySelector('.main-profile');
const project2 = document.querySelector('#project2')

icon.onanimationend = () => {icon.classList.remove('muter')};
uMode.addEventListener('click', () => {
  
  const bUbah = document.body.classList.toggle('light');
  
  uImg.style.opacity = '0'
  
  setTimeout(() => {
    if (bUbah === true) {
      uImg.src = 'image/profile/silver_profile.jpg';
      project2.src = 'image/profile/silver_profile.jpg';
    } else {
      uImg.src = 'image/profile/gold_profile.jpg';
      project2.src = 'image/profile/gold_profile.jpg';
    }
    uImg.style.opacity = '1'
  }, 250);
  
    if (bUbah === true) {
    icon.classList.remove('fa-sun')
    icon.classList.add('fa-moon')
    
  }else {
    icon.classList.add('fa-sun')
    icon.classList.remove('fa-moon')
    
  }
    icon.classList.add('muter')
});


// Fitur Modal
const modal = document.getElementById('imgModal');
const modalImg = document.getElementById('modalImg');
const modalCaption = document.getElementById('modalCaption');

document.addEventListener('click', (e) => {
  if (e.target.classList.contains('zoomable')) {
    modalImg.src = e.target.src;
    modalCaption.textContent = e.target.alt;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
});

modal.addEventListener('click', (e) => {
  if (e.target === modal || e.target.classList.contains('modal-close')) {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
});

//  Fitur Typing
const profesi = ['Cyber Security Enthusiast', 'Aspiring Pentester'];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const el = document.getElementById('typed');

function ngetik() {
  const kataSekarang = profesi[wordIndex];
  
  if (isDeleting) {
    charIndex--;
    el.textContent = kataSekarang.substring(0, charIndex);
    
    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % profesi.length;
      setTimeout(ngetik, 300)
      return;
    }
    setTimeout(ngetik, 45);
  } else {
    charIndex++;
    el.textContent = kataSekarang.substring(0, charIndex);
    
    if (charIndex === kataSekarang.length) {
      isDeleting = true;
      setTimeout(ngetik, 1900);
      return;
    }
    setTimeout(ngetik, 170);
  }
}
ngetik();


// Fitur Intersection Observer

window.addEventListener('load', () => {
  const hero = document.querySelector('.hero')
  hero.classList.add('muncul')
});


const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("muncul");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll(".reveal").forEach(el => {
  observer.observe(el);
});