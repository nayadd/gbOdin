// Flag-prediction drill. Usage: <div data-flag-drill></div> for ADD and SUB,
// or choose the operations: <div data-flag-drill="ADD SUB ADC SBC"></div>
// (INC and DEC work on B and keep the C flag.)
(function(){
  const hex=n=>n.toString(16).toUpperCase().padStart(2,'0');
  const rnd=n=>Math.floor(Math.random()*n);
  // Small pools make zero results, carries and half-carries all common.
  const pool=[0x00,0x01,0x08,0x0F,0x10,0x18,0x80,0xF0,0xFF];
  function flags(sub,a,v,cin){
    // cin is the carry going into the sum; INC/DEC override C below.
    const r=sub?a-v-cin:a+v+cin;
    return {Z:(r&255)===0, N:sub, H:sub?(a&15)<(v&15)+cin:(a&15)+(v&15)+cin>15, C:r<0||r>255, r:r&255};
  }
  function mount(el){
    const prompt=document.createElement('p'), form=document.createElement('p'), out=document.createElement('p'), tally=document.createElement('p');
    out.setAttribute('aria-live','polite'); tally.className='quiz-score';
    const ops=(el.dataset.flagDrill||'ADD SUB').split(' ');
    const boxes={};
    ['Z','N','H','C'].forEach(f=>{
      const l=document.createElement('label'), c=document.createElement('input'); c.type='checkbox'; boxes[f]=c;
      l.style.marginRight='1.2rem'; l.append(c,' '+f); form.append(l);
    });
    const btn=document.createElement('button'); btn.style.font='inherit'; form.append(btn);
    el.append(prompt,form,out,tally);
    let a,v,op,sub,one,kept,cin,solved,tried,right=0,seen=0;
    function next(){
      op=ops[rnd(ops.length)]; one=op==='INC'||op==='DEC'; sub=op==='SUB'||op==='SBC'||op==='DEC'; const uses=op==='ADC'||op==='SBC'; cin=uses&&Math.random()<.7?1:0; a=pool[rnd(pool.length)]; v=Math.random()<.2?a:pool[rnd(pool.length)];
      if(one){ v=1; kept=Math.random()<.5; }
      solved=tried=false; Object.values(boxes).forEach(c=>c.checked=false);
      btn.textContent='Check'; out.textContent='';
      prompt.innerHTML=one?`B = <code>${hex(a)}</code>, C flag = <code>${+kept}</code>. Which flags are 1 after <code>${op} B</code>?`:`A = <code>${hex(a)}</code>, B = <code>${hex(v)}</code>${uses?`, C flag = <code>${cin}</code>`:''}. Which flags does <code>${op} A, B</code> set?`;
    }
    btn.onclick=()=>{
      if(solved) return next();
      const f=flags(sub,a,v,cin); if(one) f.C=kept;
      const wrong=['Z','N','H','C'].filter(k=>boxes[k].checked!==f[k]);
      if(!tried){ seen++; if(!wrong.length) right++; tried=true; }
      tally.textContent=`First-try: ${right} / ${seen}`;
      if(!wrong.length){ solved=true; btn.textContent='Next'; out.innerHTML=`Correct. ${one?'B':'A'} becomes <code>${hex(f.r)}</code>.`; }
      else out.textContent=`Not yet. Look again at: ${wrong.join(', ')}.`;
    };
    next();
  }
  document.addEventListener('DOMContentLoaded',()=>document.querySelectorAll('[data-flag-drill]').forEach(mount));
})();
