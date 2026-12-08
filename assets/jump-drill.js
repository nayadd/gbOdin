// JR drill: given an address, the bytes and the flags, where does PC end up? Usage: <div data-jump-drill></div>
(function(){
  const hex=(n,w)=>n.toString(16).toUpperCase().padStart(w,'0');
  const rnd=n=>Math.floor(Math.random()*n);
  const OPS=[['JR',0x18,()=>true],['JR NZ,',0x20,(z,c)=>!z],['JR Z,',0x28,(z,c)=>!!z],['JR NC,',0x30,(z,c)=>!c],['JR C,',0x38,(z,c)=>!!c]];
  function mount(el){
    const prompt=document.createElement('p'), form=document.createElement('p'), out=document.createElement('p'), tally=document.createElement('p');
    out.setAttribute('aria-live','polite'); tally.className='quiz-score';
    const input=document.createElement('input'), btn=document.createElement('button');
    input.size=6; input.setAttribute('aria-label','PC afterwards, in hex'); input.style.font=btn.style.font='inherit';
    form.append('PC = ',input,' ',btn); el.append(prompt,form,out,tally);
    let at,off,op,z,c,solved,tried,right=0,seen=0;
    function next(){
      at=0x0100+rnd(16)*16; off=rnd(2)?1+rnd(12):-(1+rnd(12)); op=OPS[rnd(OPS.length)]; z=rnd(2); c=rnd(2);
      solved=tried=false; input.value=''; btn.textContent='Check'; out.textContent='';
      prompt.innerHTML=`<code>${hex(at,4)}: ${hex(op[1],2)} ${hex(off&255,2)}</code> &nbsp; ${op[0]} e8 &nbsp; with Z = ${z}, C = ${c}. Where is PC afterwards?`;
    }
    function check(){
      if(solved) return next();
      const s=input.value.trim().replace(/^(0x|\$)/i,'');
      if(!/^[0-9a-f]{1,4}$/i.test(s)){ out.textContent='Type an address in hex, like 0107.'; return; }
      const taken=op[2](z,c), want=at+2+(taken?off:0), got=parseInt(s,16), ok=got===want;
      if(!tried){ seen++; if(ok) right++; tried=true; }
      tally.textContent=`First-try: ${right} / ${seen}`;
      if(ok){ solved=true; btn.textContent='Next';
        out.textContent=taken?`Correct: ${hex(at+2,4)} ${off<0?'−':'+'} ${Math.abs(off)} = ${hex(want,4)}.`:`Correct: the condition is false, so PC just moves past both bytes.`;
      } else if(!taken) out.textContent='Not yet. Check the condition against the flags first.';
      else if(got===at+2) out.textContent='Not yet. The condition is true here, so it does jump.';
      else out.textContent=`Not yet. The offset is ${off} in decimal. Where is PC once both bytes are fetched?`;
    }
    btn.onclick=check; input.onkeydown=e=>{ if(e.key==='Enter') check(); };
    next();
  }
  document.addEventListener('DOMContentLoaded',()=>document.querySelectorAll('[data-jump-drill]').forEach(mount));
})();
