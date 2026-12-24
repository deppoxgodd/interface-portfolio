(() => {
  const box=document.querySelector('.switch'),buttons=Array.from(box.querySelectorAll('button')), panels=Array.from(document.querySelectorAll('.panels > figure'));
  const show=i=>{panels.forEach((p,k)=>p.hidden=k!==i);buttons.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));};
  buttons.forEach((b,i)=>{b.addEventListener('click',()=>show(i));b.addEventListener('keydown',e=>{let j;if(e.key==='ArrowRight')j=(i+1)%3;if(e.key==='ArrowLeft')j=(i+2)%3;if(j!==undefined){e.preventDefault();buttons[j].focus();show(j);}});});
  show(0);box.hidden=false;
})();
