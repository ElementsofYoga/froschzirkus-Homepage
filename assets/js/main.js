(function(){
  var t=document.querySelector('.nav-toggle'),n=document.getElementById('nav');
  if(t&&n){t.addEventListener('click',function(){var o=n.classList.toggle('open');t.setAttribute('aria-expanded',o)});}
  document.querySelectorAll('.nav-more').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault()})});
  document.querySelectorAll('figure[data-lightbox] img').forEach(function(img){
    img.addEventListener('click',function(){
      var lb=document.createElement('div');lb.className='lightbox';
      var big=document.createElement('img');big.src=img.src;big.alt=img.alt;lb.appendChild(big);
      lb.addEventListener('click',function(){lb.remove()});
      document.addEventListener('keydown',function k(e){if(e.key==='Escape'){lb.remove();document.removeEventListener('keydown',k)}});
      document.body.appendChild(lb);
    });
  });
})();
(function(){
  var h=location.hostname;
  if(h && !/froschzirkus\.de$|github\.io$|localhost|127\.0\.0\.1/.test(h)){
    document.querySelectorAll('.kutego-box').forEach(function(b){
      var p=document.createElement('p');p.className='preview-note';
      p.textContent='Vorschau: Die Kutego-Kurstermine werden hier aus Sicherheitsgründen nicht geladen. Auf der echten Website erscheinen sie an dieser Stelle.';
      b.insertBefore(p,b.querySelector('iframe'));
    });
  }
})();

// Startseiten-Bühne: Folienwechsel mit Pfeilen, Nummern und automatischem Wechsel
(function(){
  var st=document.querySelector('.stage'); if(!st) return;
  var sl=st.querySelectorAll('.slide'), dots=st.querySelectorAll('.dot'), i=0, t;
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  function go(n){
    i=(n+sl.length)%sl.length;
    sl.forEach(function(s,k){var a=k===i;s.classList.toggle('is-active',a);if(a)s.removeAttribute('aria-hidden');else s.setAttribute('aria-hidden','true');});
    dots.forEach(function(d,k){d.classList.toggle('is-active',k===i);});
    st.querySelectorAll('.stage__bg').forEach(function(b,k){b.classList.toggle('is-active',k===i);});
  }
  // Bildwechsel innerhalb der aktiven Folie
  var ft=null;
  function fade(){ clearInterval(ft); if(reduce) return; ft=setInterval(function(){
    var im=sl[i].querySelectorAll('.fade img'); if(im.length<2) return;
    var c=0; im.forEach(function(x,k){if(x.classList.contains('is-on'))c=k;});
    im[c].classList.remove('is-on'); im[(c+1)%im.length].classList.add('is-on');
  },3200); }
  function dur(){ return Math.max(7000, sl[i].querySelectorAll('.fade img').length*3200); }
  function play(){ if(reduce) return; clearTimeout(t); fade(); t=setTimeout(function(){go(i+1);play();},dur()); }
  st.querySelectorAll('.arrow').forEach(function(b){b.addEventListener('click',function(){go(i+ +b.dataset.dir);play();});});
  dots.forEach(function(d){d.addEventListener('click',function(){go(+d.dataset.go);play();});});
  st.addEventListener('mouseenter',function(){clearTimeout(t);clearInterval(ft);});
  st.addEventListener('mouseleave',play);
  st.addEventListener('focusin',function(){clearTimeout(t);clearInterval(ft);});
  play();
})();
