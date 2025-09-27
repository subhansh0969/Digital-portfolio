/* --- script.js --- */
// Dark mode toggle
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', ()=>{
  document.documentElement.classList.toggle('dark');
});

// Scroll to top button
const scrollTopBtn = document.getElementById('scroll-top');
window.addEventListener('scroll',()=>{
  scrollTopBtn.style.display = window.scrollY>300?'block':'none';
});
scrollTopBtn.addEventListener('click',()=>{
  window.scrollTo({top:0,behavior:'smooth'});
});

// Typing effect
const typingEl = document.querySelector('.typing');
const words = JSON.parse(typingEl.getAttribute('data-words'));
let wordIndex = 0, letterIndex = 0, typing=true;
function type(){
  if(wordIndex>=words.length) wordIndex=0;
  if(typing){
    if(letterIndex<words[wordIndex].length){
      typingEl.textContent += words[wordIndex][letterIndex];
      letterIndex++;
      setTimeout(type,100);
    } else {
      typing=false;
      setTimeout(type,1500);
    }
  } else {
    if(letterIndex>0){
      typingEl.textContent = words[wordIndex].slice(0,letterIndex-1);
      letterIndex--;
      setTimeout(type,50);
    } else {
      typing=true;
      wordIndex++;
      setTimeout(type,300);
    }
  }
}
type();

// Skills animation on scroll
const skills = document.querySelectorAll('.progress');
function animateSkills(){
  skills.forEach(skill=>{
    const value = skill.getAttribute('data-value');
    skill.querySelector('.progress-bar').style.width = value+'%';
  });
}

// Reveal elements on scroll
const revealEls = document.querySelectorAll('.reveal');
function revealOnScroll(){
  revealEls.forEach(el=>{
    const top = el.getBoundingClientRect().top;
    if(top < window.innerHeight - 100){
      el.classList.add('active');
    }
  });
}
window.addEventListener('scroll',()=>{
  revealOnScroll();
  animateSkills();
});

// Modal logic
const modal = document.getElementById('modal');
const modalClose = document.getElementById('modal-close');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const viewBtns = document.querySelectorAll('.project-card .view');
viewBtns.forEach(btn=>{
  btn.addEventListener('click',()=>{
    modalImg.src = btn.dataset.img;
    modalTitle.textContent = btn.dataset.title;
    modalDesc.textContent = btn.dataset.desc;
    modal.style.display='flex';
    modal.setAttribute('aria-hidden','false');
  });
});
modalClose.addEventListener('click',()=>{
  modal.style.display='none';
  modal.setAttribute('aria-hidden','true');
});
modal.addEventListener('click',(e)=>{
  if(e.target===modal){
    modal.style.display='none';
    modal.setAttribute('aria-hidden','true');
  }
});

// Project filter
const filterBtns = document.querySelectorAll('.filter');
const projectCards = document.querySelectorAll('.project-card');
filterBtns.forEach(btn=>{
  btn.addEventListener('click',()=>{
    filterBtns.forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    const category = btn.dataset.filter;
    projectCards.forEach(card=>{
      if(category==='all'||card.dataset.category===category){
        card.style.display='block';
      } else { card.style.display='none'; }
    });
  });
});

// Update footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Form validation
const form = document.getElementById('contact-form');
form.addEventListener('submit',(e)=>{
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  let valid=true;
  if(!name){setError('name','Name is required'); valid=false;} else{clearError('name');}
  if(!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setError('email','Valid email is required'); valid=false;} else{clearError('email');}
  if(!message){setError('message','Message cannot be empty'); valid=false;} else{clearError('message');}
  if(valid){alert('Message sent successfully!'); form.reset();}
});
function setError(id,msg){
  const field = document.getElementById(id);
  field.parentElement.querySelector('small.error').textContent=msg;
}
function clearError(id){
  const field = document.getElementById(id);
  field.parentElement.querySelector('small.error').textContent='';
}