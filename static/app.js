(function(){
  const display = document.getElementById('display');
  let expr = '';

  function setDisplay(val){ display.textContent = val; }

  function sendEval(expression){
    return fetch('/api/calc',{
      method:'POST',
      headers:{'Content-Type':'application/json'},
      body: JSON.stringify({expression})
    }).then(r=>r.json());
  }

  document.querySelectorAll('.btn').forEach(btn=>{
    btn.addEventListener('click', async ()=>{
      const val = btn.getAttribute('data-value');
      const action = btn.getAttribute('data-action');
      if(action==='clear'){ expr=''; setDisplay('0'); return; }
      if(action==='back'){ expr = expr.slice(0,-1); setDisplay(expr||'0'); return; }
      if(action==='equals'){
        if(!expr) return;
        setDisplay('=');
        try{
          const json = await sendEval(expr);
          if(json.error){ setDisplay('Error'); }
          else{ setDisplay(String(json.result)); expr = String(json.result); }
        }catch(e){ setDisplay('Error'); }
        return;
      }
      // value button
      expr += val;
      setDisplay(expr);
    });
  });

  // keyboard support
  window.addEventListener('keydown', (e)=>{
    if(e.key === 'Enter'){
      document.querySelector('[data-action="equals"]').click();
      e.preventDefault();
      return;
    }
    if(e.key === 'Backspace'){
      document.querySelector('[data-action="back"]').click();
      return;
    }
    if(e.key === 'Escape'){
      document.querySelector('[data-action="clear"]').click();
      return;
    }
    const allowed = '0123456789+-*/.%';
    if(allowed.includes(e.key)){
      expr += e.key;
      setDisplay(expr);
    }
  });
})();
