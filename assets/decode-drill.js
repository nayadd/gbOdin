// Decoding drill for LD r8, r8 opcodes (40-7F). Usage: <div data-decode-drill></div>
(function(){
  const R8=['B','C','D','E','H','L','[HL]','A'];
  function mount(el){
    const prompt=document.createElement('p'), form=document.createElement('p'), out=document.createElement('p'), tally=document.createElement('p');
    out.setAttribute('aria-live','polite'); tally.className='quiz-score';
    const pick=label=>{
      const s=document.createElement('select'); s.setAttribute('aria-label',label); s.style.font='inherit';
      s.add(new Option(label,'')); R8.forEach(r=>s.add(new Option(r,r))); return s;
    };
    const dst=pick('destination'), src=pick('source'), btn=document.createElement('button');
    btn.style.font='inherit';
    form.append('LD ',dst,' , ',src,' ',btn);
    el.append(prompt,form,out,tally);
    let op, solved, tried, right=0, seen=0;
    function next(){
      let n; do { n=0x40+Math.floor(Math.random()*64); } while(n===0x76||n===op);
      op=n; solved=false; tried=false; dst.value=src.value=''; btn.textContent='Check'; out.textContent='';
      prompt.innerHTML=`Decode <code>${op.toString(16).toUpperCase()}</code>`;
    }
    btn.onclick=()=>{
      if(solved) return next();
      if(!dst.value||!src.value){ out.textContent='Pick both operands first.'; return; }
      const bits=op.toString(2).padStart(8,'0'), d=R8[(op>>3)&7], s=R8[op&7], ok=dst.value===d&&src.value===s;
      if(!tried){ seen++; if(ok) right++; tried=true; }
      tally.textContent=`First-try: ${right} / ${seen}`;
      if(ok){ solved=true; btn.textContent='Next';
        out.innerHTML=`Correct: <code>${bits.slice(0,2)} ${bits.slice(2,5)} ${bits.slice(5)}</code> is LD ${d}, ${s}.`;
      } else out.innerHTML=`Not yet. In binary it's <code>${bits}</code>. Split it 2 + 3 + 3 and try again.`;
    };
    next();
  }
  document.addEventListener('DOMContentLoaded',()=>document.querySelectorAll('[data-decode-drill]').forEach(mount));
})();
