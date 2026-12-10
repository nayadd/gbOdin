// ADD SP, e8 drill: the flags come from adding the low byte of SP and e8 as unsigned bytes. Usage: <div data-sp-drill></div>
(function(){
  const hex=(n,w)=>n.toString(16).toUpperCase().padStart(w,'0');
  const rnd=n=>Math.floor(Math.random()*n);
  const SPS=[0xDFF0,0xDFF8,0xDFFE,0xC00F,0xD005,0xCFFF,0xD100];
  const ES=[0x01,0x02,0x05,0x08,0x0B,0x10,0xFF,0xFE,0xF8,0xF0];
  function mount(el){
    const mk=t=>document.createElement(t);
    const prompt=mk('p'), form=mk('p'), out=mk('p'), tally=mk('p'), btn=mk('button');
    out.setAttribute('aria-live','polite'); tally.className='quiz-score'; btn.style.font='inherit';
    const box=l=>{ const lab=mk('label'), c=mk('input'); c.type='checkbox'; lab.append(c,' '+l+' '); lab.style.marginRight='1em'; form.append(lab); return c; };
    const h=box('H'), c=box('C'); form.append(btn); el.append(prompt,form,out,tally);
    let sp,e,solved,tried,right=0,seen=0;
    function next(){
      sp=SPS[rnd(SPS.length)]; e=ES[rnd(ES.length)]; solved=tried=false;
      h.checked=c.checked=false; out.textContent=''; btn.textContent='Check';
      const s=e>127?`−${256-e}`:`+${e}`;
      prompt.innerHTML=`SP = <code>${hex(sp,4)}</code>. Which flags does <code>ADD SP, ${hex(e,2)}</code> (that's ${s}) set?`;
    }
    function check(){
      if(solved) return next();
      const lo=sp&0xFF, wh=(lo&0xF)+(e&0xF)>0xF, wc=lo+e>0xFF, ok=h.checked===wh&&c.checked===wc;
      if(!tried){ seen++; if(ok) right++; tried=true; }
      tally.textContent=`First-try: ${right} / ${seen}`;
      const why=`Low digits: ${hex(lo&0xF,1)} + ${hex(e&0xF,1)} = ${hex((lo&0xF)+(e&0xF),2)}. Low bytes: ${hex(lo,2)} + ${hex(e,2)} = ${hex(lo+e,3)}.`;
      if(ok){ solved=true; btn.textContent='Next'; out.textContent=`Correct. ${why}`; }
      else out.textContent=`Not yet: look again at ${h.checked!==wh&&c.checked!==wc?'both':h.checked!==wh?'H':'C'}. Ignore the sign: add the low byte of SP and ${hex(e,2)} as plain bytes. ${h.checked!==wh?'Do the low digits go past F?':'Does the sum go past FF?'}`;
    }
    btn.onclick=check; next();
  }
  document.addEventListener('DOMContentLoaded',()=>document.querySelectorAll('[data-sp-drill]').forEach(mount));
})();
