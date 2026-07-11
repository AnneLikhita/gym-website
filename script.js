document.addEventListener('DOMContentLoaded', () => {

  const nav = document.querySelector('.navbar');
  const btt = document.querySelector('.btt');
  window.addEventListener('scroll', () => {
    nav && nav.classList.toggle('scrolled', window.scrollY > 50);
    btt && btt.classList.toggle('show', window.scrollY > 500);
  }, { passive:true });
  btt && btt.addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));

  const burger = document.querySelector('.hamburger');
  const mob    = document.querySelector('.mobile-menu');
  if (burger && mob) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('open');
      mob.classList.toggle('open');
      document.body.style.overflow = mob.classList.contains('open') ? 'hidden' : '';
    });
    mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      burger.classList.remove('open');
      mob.classList.remove('open');
      document.body.style.overflow = '';
    }));
  }

  const counts = document.querySelectorAll('.count-up');
  if (counts.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el  = e.target;
        const end = parseFloat(el.dataset.to);
        const suf = el.dataset.suf || '';
        const dur = 1600;
        const t0  = performance.now();
        const run = now => {
          const p = Math.min((now - t0) / dur, 1);
          const v = end * (1 - Math.pow(1 - p, 3));
          el.textContent = (Number.isInteger(end) ? Math.round(v) : v.toFixed(1)) + suf;
          if (p < 1) requestAnimationFrame(run);
        };
        requestAnimationFrame(run);
        io.unobserve(el);
      });
    }, { threshold: .5 });
    counts.forEach(c => io.observe(c));
  }

  if ('IntersectionObserver' in window) {
    const targets = document.querySelectorAll('.card, .plan, .trainer, .c-item');
    const ro = new IntersectionObserver(entries => {
      entries.forEach((en, i) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        setTimeout(() => {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, (el.dataset.d || 0) * 80);
        ro.unobserve(el);
      });
    }, { threshold: .12 });
    targets.forEach((el, i) => {
      el.dataset.d = i % 3;
      el.style.opacity = '0';
      el.style.transform = 'translateY(22px)';
      el.style.transition = 'opacity .55s ease, transform .55s ease';
      ro.observe(el);
    });
  }

  const setErr   = (f, msg) => { f.classList.add('invalid'); const e = f.querySelector('.field-error'); if(e) e.textContent = msg; };
  const clearErr = f => f.classList.remove('invalid');
  const validate = inp => {
    const f   = inp.closest('.field');
    if (!f) return true;
    const val = inp.value.trim();
    if (inp.required && !val)                                         
       { 
        setErr(f,'Required.'); 
        return false;
       }
    if (inp.type==='email'    && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) { setErr(f,'Enter a valid email.'); return false; }
    if (inp.type==='tel'      && val && !/^[0-9+\-\s()]{7,}$/.test(val))         { setErr(f,'Enter a valid phone.'); return false; }
    if (inp.type==='password' && val && inp.dataset.min && val.length < +inp.dataset.min) { setErr(f,`Min ${inp.dataset.min} characters.`); return false; }
    clearErr(f); return true;
  };
  document.querySelectorAll('form[data-v]').forEach(form => {
    form.querySelectorAll('input,select,textarea').forEach(i => i.addEventListener('blur', () => validate(i)));
    form.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      form.querySelectorAll('input,select,textarea').forEach(i => { if(!validate(i)) ok=false; });
      const pw = form.querySelector('[name=pw]'), cp = form.querySelector('[name=cpw]');
      if (pw && cp && cp.value && pw.value !== cp.value) { setErr(cp.closest('.field'),'Passwords do not match.'); ok=false; }
      if (!ok) return;
      const banner = document.querySelector('.success-banner');
      const txt    = form.dataset.msg || 'Done!';
      const redir  = form.dataset.redirect;
      if (banner) { banner.textContent = txt; banner.classList.add('show'); form.reset(); }
      if (redir) setTimeout(() => window.location.href = redir, 1500);
    });
  });

});
function searchGym() {
    let search = document.getElementById("searchInput").value.toLowerCase();

    if (search === "hiit" || search === "hiit blast") {
        window.location.href = "services.html";
    }
    else if (search === "yoga") {
        window.location.href = "services.html";
    }
    else if (search === "zumba") {
        window.location.href = "services.html";
    }
    else if (search === "kickboxing") {
        window.location.href = "services.html";
    }
    else if (search === "crossfit") {
        window.location.href = "services.html";
    }
    else if (search === "spin" || search === "cycle") {
        window.location.href = "services.html";
    }
    else if (search === "likhita" || search === "anne" || search === "priya" || search === "harry") {
        window.location.href = "about.html";
    }
    else {
        alert("No results found!");
    }
}
document.getElementById("searchInput").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        searchGym();
    }
});