let n=0;const c=document.getElementById('count');
document.getElementById('inc').onclick=()=>c.textContent=++n;
document.getElementById('dec').onclick=()=>c.textContent=--n;
document.getElementById('theme').onclick=()=>document.body.classList.toggle('light');
    