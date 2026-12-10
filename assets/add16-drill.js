// ADD HL, r16 drill: which of H and C does the addition set? Usage: <div data-add16-drill></div>
(function(){
  const hex=n=>n.toString(16).toUpperCase().padStart(4,'0');
  const rnd=n=>Math.floor(Math.random()*n);
  // Values chosen so that H, C, both and neither all come up often.
  const pool=[0x0001,0x0100,0x0800,0x0F00,0x0FFF,0x1234,0x7000,0x8000,0x8800,0xF000,0xFFFF];
  function mount(el){
    const mk=t=>document.createElement(t);
    const prompt=mk('p'), form=mk('p'), out=mk('p'), tally=mk('p'), btn=mk('button');
    out.setAttribute('aria-live','polite'); tally.className='quiz-score'; btn.style.font='inherit';
    const box=l=>{ const lab=mk('label'), c=mk('input'); c.type='checkbox'; lab.append(c,' '+l+' '); lab.style.marginRight='1em'; form.append(lab); return c; };
    const h=box('H'), c=box('C'); form.append(btn); el.append(prompt,form,out,tally);
    let hl,v,solved,tried,right=0,seen=0;
    function next(){
      hl=pool[rnd(pool.length)]; v=pool[rnd(pool.length)]; solved=tried=false;
      h.checked=c.checked=false; out.textContent=''; btn.textContent='Check';
      prompt.innerHTML=`HL = <code>${hex(hl)}</code>, BC = <code>${hex(v)}</code>. Which flags does <code>ADD HL, BC</code> set?`;
    }
    function check(){
      if(solved) return next();
      const wh=(hl&0xFFF)+(v&0xFFF)>0xFFF, wc=hl+v>0xFFFF, ok=h.checked===wh&&c.checked===wc;
      if(!tried){ seen++; if(ok) right++; tried=true; }
      tally.textContent=`First-try: ${right} / ${seen}`;
      const sum=`${hex(hl)} + ${hex(v)} = ${hex((hl+v)&0xFFFF)}${wc?', with a carry out of the top':''}.`;
      const low=`Low three digits: ${hex(hl&0xFFF).slice(1)} + ${hex(v&0xFFF).slice(1)} = ${((hl&0xFFF)+(v&0xFFF)).toString(16).toUpperCase().padStart(3,'0')}.`;
      if(ok){ solved=true; btn.textContent='Next'; out.textContent=`Correct. ${sum} ${low}`; }
      else out.textContent=`Not yet: look again at ${h.checked!==wh&&c.checked!==wc?'both':h.checked!==wh?'H':'C'}. ${h.checked!==wh?'Add just the low three digits: do they go past FFF?':'Does the whole sum go past FFFF?'}`;
    }
    btn.onclick=check; next();
  }
  document.addEventListener('DOMContentLoaded',()=>document.querySelectorAll('[data-add16-drill]').forEach(mount));
})();
