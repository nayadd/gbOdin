// Conditional CALL/RET drill: given the flags and the top of the stack, where do PC and SP end up? Usage: <div data-call-drill></div>
(function(){
  const hex=(n,w)=>n.toString(16).toUpperCase().padStart(w,'0');
  const rnd=n=>Math.floor(Math.random()*n);
  const CC=[['NZ',(z,c)=>!z],['Z',(z,c)=>!!z],['NC',(z,c)=>!c],['C',(z,c)=>!!c]];
  function mount(el){
    const mk=t=>document.createElement(t);
    const prompt=mk('p'), form=mk('p'), out=mk('p'), tally=mk('p'), btn=mk('button');
    out.setAttribute('aria-live','polite'); tally.className='quiz-score'; btn.style.font='inherit';
    const field=l=>{ const i=mk('input'); i.size=5; i.style.font='inherit'; i.setAttribute('aria-label',l+' afterwards, in hex'); form.append(l+' = ',i,' '); return i; };
    const pc=field('PC'), sp=field('SP'); form.append(btn); el.append(prompt,form,out,tally);
    const SP=0xDFF8;
    let at,call,taken,target,top,solved,tried,right=0,seen=0;
    function next(){
      const i=rnd(4), z=rnd(2), c=rnd(2);
      at=0x0200+rnd(16)*16; call=!!rnd(2); target=0x0400+rnd(16)*16; top=0x0150+rnd(10); taken=CC[i][1](z,c);
      solved=tried=false; pc.value=sp.value=out.textContent=''; btn.textContent='Check';
      const op=(call?0xC4:0xC0)+i*8;
      const bytes=call?`${hex(op,2)} ${hex(target&255,2)} ${hex(target>>8,2)}`:hex(op,2);
      prompt.innerHTML=`<code>${hex(at,4)}: ${bytes}</code>, <strong>${call?`CALL ${CC[i][0]}, ${hex(target,4)}`:`RET ${CC[i][0]}`}</strong><br>Z = ${z}, C = ${c}. SP = <code>${hex(SP,4)}</code>, and the value on top of the stack is <code>${hex(top,4)}</code>.`;
    }
    const read=f=>parseInt(f.value.trim().replace(/^(0x|\$)/i,''),16);
    function check(){
      if(solved) return next();
      const len=call?3:1, wantPc=taken?(call?target:top):at+len, wantSp=taken?(call?SP-2:SP+2):SP;
      const p=read(pc), s=read(sp);
      if(isNaN(p)||isNaN(s)){ out.textContent='Fill in both, in hex, like 0203.'; return; }
      const a=p===wantPc, b=s===wantSp;
      if(!tried){ seen++; if(a&&b) right++; tried=true; }
      tally.textContent=`First-try: ${right} / ${seen}`;
      if(a&&b){ solved=true; btn.textContent='Next';
        out.textContent='Correct. '+(!taken?`The condition is false, so PC only moves past the ${len===3?'3 bytes':'1 byte'} and the stack is untouched.`:call?`It pushed ${hex(at+3,4)} and jumped.`:`It popped ${hex(top,4)} into PC.`);
      } else out.textContent=`Not yet: look again at ${!a&&!b?'both':a?'SP':'PC'}. `+(!taken?`The condition is false here. ${call?'CALL is 3 bytes long.':'RET is 1 byte long.'}`:call?'The condition is true here: it pushes 2 bytes, then jumps.':'The condition is true here: it pops 2 bytes into PC.');
    }
    btn.onclick=check; [pc,sp].forEach(f=>f.onkeydown=e=>{ if(e.key==='Enter') check(); });
    next();
  }
  document.addEventListener('DOMContentLoaded',()=>document.querySelectorAll('[data-call-drill]').forEach(mount));
})();
