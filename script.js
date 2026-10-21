const words=['Hello','Habari','Mambo','Karibu'];let w=0;
document.getElementById('hi').onclick=e=>{w=(w+1)%words.length;e.target.textContent=words[w]};
const lb=document.getElementById('lb'),lbi=lb.querySelector('img');
document.querySelectorAll('.pics button, .moments button').forEach(b=>b.addEventListener('click',()=>{const i=b.querySelector('img');lbi.src=i.src;lbi.alt=i.alt;lb.showModal()}));
lb.addEventListener('click',()=>lb.close());
document.getElementById('theme').onclick=()=>{
  const r=document.documentElement;const dark=r.dataset.theme?r.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
  r.dataset.theme=dark?'light':'dark'};
const cp=document.getElementById('copy');
cp.onclick=async()=>{try{await navigator.clipboard.writeText(cp.dataset.email);cp.textContent='Copied'}catch(e){cp.textContent='Select the email'}
  setTimeout(()=>cp.textContent='Copy my email',2000)};
