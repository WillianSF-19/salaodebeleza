function buildWhatsLink(numero, texto){
  const clean = numero.replace(/[^\d]/g, "");
  const msg = encodeURIComponent(texto);
  return `https://wa.me/${clean}?text=${msg}`;
}



const menuBtn = document.getElementById("menuBtn");
const menu = document.getElementById("menu");
if(menuBtn && menu){
  menuBtn.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  


  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  }));
}



const tabs = document.querySelectorAll(".tab");
const panels = document.querySelectorAll(".tab-panel");

document.getElementById('tab-estetica')?.setAttribute('aria-label', 'Estética');
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    const key = tab.dataset.tab;
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    panels.forEach(p => p.classList.remove("active"));
    const panel = document.getElementById(`tab-${key}`);
    if(panel){
      panel.classList.add("active");
      
      panel.setAttribute("tabindex", "-1");
      panel.focus({ preventScroll:true });
    }
  });
});



const numero = (window.SALAO_WHATS && window.SALAO_WHATS.numero) || "5599999999999";



const whatsDefault = document.getElementById("whatsDefault");
if(whatsDefault){
  const msg = "Olá! Gostaria de agendar um horário no Studio Hair & Co. Podem me ajudar?";
  whatsDefault.href = buildWhatsLink(numero, msg);
}



const wppFloatBtn = document.getElementById("wppFloatBtn");
if(wppFloatBtn){
  const msgFloat = "Olá! Vim pelo site do Studio Hair & Co. e gostaria de um horário.";
  wppFloatBtn.href = buildWhatsLink(numero, msgFloat);
}



const form = document.getElementById("contatoForm");
const formMsg = document.getElementById("formMsg");
if(form){
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const nome = data.get("nome")?.toString().trim();
    const tel = data.get("telefone")?.toString().trim();
    const mensagem = data.get("mensagem")?.toString().trim();
    if(!nome || !tel || !mensagem){
      formMsg.textContent = "Por favor, preencha todos os campos.";
      formMsg.style.color = "#b83b63";
      return;
    }
    


    const texto = `Olá, sou ${nome}. Meu telefone: ${tel}. Mensagem: ${mensagem}`;
    window.open(buildWhatsLink(numero, texto), "_blank", "noopener");
    form.reset();
    formMsg.textContent = "Abrimos uma conversa no WhatsApp com sua mensagem. Obrigado!";
    formMsg.style.color = "#1a7f37";
  });
}



const yearEl = document.getElementById("year");
if(yearEl){ yearEl.textContent = new Date().getFullYear(); }



(function(){
  const imgs = Array.from(document.querySelectorAll('.gallery img'));
  if(!imgs.length) return;
  let lb, lbImg, closeBtn, prevBtn, nextBtn, current = 0;
  function markup(){
    return (
      '<div class="lightbox-content">'
      + '<button class="close" aria-label="Fechar (Esc)">×</button>'
      + '<button class="nav prev btn" aria-label="Anterior">‹</button>'
      + '<img alt="" />'
      + '<button class="nav next btn" aria-label="Próxima">›</button>'
      + '</div>'
    );
  }
  function ensureLightbox(){
    if(lb) return;
    lb = document.createElement('div');
    lb.className = 'lightbox';
    lb.setAttribute('role','dialog');
    lb.setAttribute('aria-modal','true');
    lb.innerHTML = markup();
    document.body.appendChild(lb);
    lbImg = lb.querySelector('img');
    closeBtn = lb.querySelector('.close');
    prevBtn = lb.querySelector('.prev');
    nextBtn = lb.querySelector('.next');
    lb.addEventListener('click', (e)=>{ if(e.target === lb) close(); });
    closeBtn.addEventListener('click', close);
    prevBtn.addEventListener('click', showPrev);
    nextBtn.addEventListener('click', showNext);
    document.addEventListener('keydown', (e)=>{
      if(!lb.classList.contains('open')) return;
      if(e.key === 'Escape') close();
      if(e.key === 'ArrowLeft') showPrev();
      if(e.key === 'ArrowRight') showNext();
    });

    

    let sx = 0, sy = 0, ex = 0, ey = 0;
    const thresh = 40; 
    lb.addEventListener('touchstart', (e)=>{
      if(!e.touches || !e.touches.length) return;
      sx = e.touches[0].clientX;
      sy = e.touches[0].clientY;
      ex = sx; ey = sy;
    }, {passive:true});
    lb.addEventListener('touchmove', (e)=>{
      if(!e.touches || !e.touches.length) return;
      ex = e.touches[0].clientX;
      ey = e.touches[0].clientY;
    }, {passive:true});
    lb.addEventListener('touchend', ()=>{
      const dx = ex - sx;
      const dy = ey - sy;
      if(Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > thresh){
        if(dx < 0) showNext(); else showPrev();
      }
    });
  }
  function setImageByIndex(idx){
    current = (idx + imgs.length) % imgs.length;
    const img = imgs[current];
    const src = img.getAttribute('data-full') || img.currentSrc || img.src;
    lbImg.src = src;
    lbImg.alt = img.alt || '';
  }
  function openAt(index){
    ensureLightbox();
    setImageByIndex(index);
    lb.classList.add('open');
    document.body.classList.add('no-scroll');
    closeBtn.focus();
  }
  function close(){
    if(!lb) return;
    lb.classList.remove('open');
    document.body.classList.remove('no-scroll');
    lbImg.src = '';
  }
  function showPrev(){ setImageByIndex(current - 1); }
  function showNext(){ setImageByIndex(current + 1); }
  imgs.forEach((img, index) => {
    img.style.cursor = 'zoom-in';
    img.addEventListener('click', ()=> openAt(index));
  });
})();
