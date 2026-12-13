(() => {
  const controls=document.querySelector('.message-controls'), search=document.getElementById('message-search'), filter=document.getElementById('message-filter');
  const groups=[...document.querySelectorAll('.message-group')];
  const norm=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  controls.hidden=false;
  function update(){let count=0;for(const group of groups){let shown=0;for(const card of group.querySelectorAll('.message-card')){const show=(filter.value==='all'||filter.value===group.dataset.category)&&norm(card.querySelector('h3').textContent+' '+card.querySelector('.message-text').textContent).includes(norm(search.value.trim()));card.hidden=!show;if(show)shown++;}group.hidden=shown===0;count+=shown;}document.getElementById('message-count').textContent=`${count} ${count===1?'mensaje':'mensajes'}`;document.getElementById('message-empty').hidden=count!==0;}
  search.addEventListener('input',update);filter.addEventListener('change',update);
  for(const button of document.querySelectorAll('.copy-message')){button.hidden=false;button.addEventListener('click',async()=>{const card=button.closest('.message-card'), text=card.querySelector('.message-text').textContent, status=card.querySelector('.copy-status');try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);}else{const field=document.createElement('textarea');field.value=text;field.style.position='fixed';field.style.opacity='0';document.body.append(field);field.select();const ok=document.execCommand('copy');field.remove();button.focus();if(!ok)throw Error('No copiado');}status.textContent='Mensaje copiado.';}catch{status.textContent='No se pudo copiar. Selecciona el texto y cópialo manualmente.';}});}
})();
