const one = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const cards = all('.deck a');
let current = 0;
const labels = ['PIANA', 'FORMA GŁOSU', 'SPLOTY'];
one('.switch').hidden = false;
all('.switch button').forEach((btn, i) => btn.onclick = () => {
  current = (current + (i ? 1 : 2)) % 3;
  cards.forEach((card, j) => card.className = ['front','left','right'][(j-current+3)%3]);
  one('.switch span').textContent = '0'+(current+1)+' / 03　 '+labels[current];
});
function filter(group) {
  all('.grid article').forEach(a => a.hidden = group !== 'all' && !a.classList.contains(group));
  all('.filters button').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.group===group)));
}
one('.filters').hidden = false;
all('.filters button').forEach(b => b.onclick = () => filter(b.dataset.group));
cards.forEach(a => a.addEventListener('click',()=>filter('all')));
window.addEventListener('hashchange',()=>{
  const target=document.getElementById(location.hash.slice(1));
  if (target?.matches('article[hidden]')) {filter('all');target.scrollIntoView();}
});
const dialog=one('dialog');
const extra = {
  piana:[['piana','Post reklamowy w kwadracie'],['pion','Wersja pionowa do relacji'],['mydla','Pięć plansz karuzeli produktowej']],
  miekko:[['miekko','Logotyp, wizytówka i cennik usług'],['karta','Przód wizytówki z logotypem']],
  plakaty:[['forma','Forma głosu — plakat przeglądu literatury mówionej'],['sploty','Sploty — plakat wystawy tkaniny artystycznej']]
};
if (dialog.showModal) {
  all('[data-view]').forEach(a=>a.onclick = e=>{
    if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey) return;
    e.preventDefault();
    one('#d-title').textContent=a.querySelector('h3').textContent;
    const gallery=one('.gallery');
    gallery.replaceChildren();
    for(const [name,alt] of extra[a.dataset.view]){
      const img=new Image();
      img.src='assets/'+name+'.webp'; img.alt=alt; gallery.append(img);
    }
    const note=document.createElement('p');
    note.textContent='Projekt demonstracyjny przygotowany z użyciem AI.';
    gallery.append(note);
    dialog.showModal();
    dialog.scrollTop=0;
  });
  one('.d-bar button').onclick=()=>dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
}
