(() => {
  const form = document.getElementById('cost-form');
  const fields = ['materiales','mano','otros','fijos','precio','unidades'].map(id=>document.getElementById(id));
  const outputs = ['variable','aporte','equilibrio','ganancia'].map(id=>document.getElementById(id));
  const warn = document.getElementById('calc-warning');
  const money = new Intl.NumberFormat('es-PE',{style:'currency',currency:'PEN',minimumFractionDigits:2});
  function update(){
    const vals = fields.map(f=>f.valueAsNumber);
    const valid = fields.every((f,i)=>f.validity.valid && Number.isFinite(vals[i]) && vals[i]>=0) && Number.isSafeInteger(vals[5]);
    warn.hidden = true;
    outputs.forEach(o=>o.classList.remove('negative'));
    if(!valid){outputs.forEach(o=>o.textContent='—');warn.textContent='Completa todos los campos con números válidos y no negativos. Las unidades deben ser enteras.';warn.hidden=false;return;}
    const [m,l,o,f,p,u]=vals, cents=x=>Math.round(x*100), v=cents(m)+cents(l)+cents(o), a=cents(p)-v, fixed=cents(f), profit=a*u-fixed;
    if(![v,a,fixed,profit].every(Number.isSafeInteger)){outputs.forEach(o=>o.textContent='—');warn.textContent='Introduce valores más pequeños.';warn.hidden=false;return;}
    outputs[0].textContent=money.format(v/100); outputs[1].textContent=money.format(a/100);
    outputs[2].textContent=a>0?`${Math.ceil(fixed/a).toLocaleString('es-PE')} unidades`:fixed===0&&a===0?'0 unidades':'No alcanzable';
    outputs[3].textContent=money.format(profit/100);
    outputs[1].classList.toggle('negative',a<0);outputs[3].classList.toggle('negative',profit<0);
    if(a<=0){warn.textContent=a===0?'El precio cubre solo los costos variables; no deja aporte para gastos fijos.':'El precio está por debajo del costo variable por unidad.';warn.hidden=false;}
    else if(profit<0){warn.textContent='Con este volumen de ventas, no se cubren todos los costos fijos.';warn.hidden=false;}
  }
  form.addEventListener('submit',e=>e.preventDefault());form.addEventListener('input',update);form.addEventListener('reset',()=>setTimeout(update,0));update();
})();
