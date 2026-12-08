// Address drill: given the registers and an opcode, which address does the load use? Usage: <div data-address-drill></div>
(function(){
  const hex=(n,w)=>n.toString(16).toUpperCase().padStart(w,'0');
  const rnd=n=>Math.floor(Math.random()*n);
  // [opcode, operand bytes, address, hint]
  const pair=(op,k)=>[op,0,s=>s[k],()=>`Split it into 00 rr ${op&8?'1010':'0010'}. Which pair is rr?`];
  const OPS=[pair(0x02,'BC'),pair(0x0A,'BC'),pair(0x12,'DE'),pair(0x1A,'DE'),
    [0x22,0,s=>s.HL,()=>'rr is 2. HL moves after the access, not before.'],
    [0x2A,0,s=>s.HL,()=>'rr is 2. HL moves after the access, not before.'],
    [0x32,0,s=>s.HL,()=>'rr is 3, which means [HL-] here, not SP.'],
    [0x3A,0,s=>s.HL,()=>'rr is 3, which means [HL-] here, not SP.'],
    [0xEA,2,s=>s.lo|s.hi<<8,()=>'The operand is a full address, low byte first.'],
    [0xFA,2,s=>s.lo|s.hi<<8,()=>'The operand is a full address, low byte first.'],
    [0xE0,1,s=>0xFF00+s.lo,()=>'This is LDH: add the byte to FF00.'],
    [0xF0,1,s=>0xFF00+s.lo,()=>'This is LDH: add the byte to FF00.'],
    [0xE2,0,s=>0xFF00+(s.BC&255),()=>'This is LDH [C]: C is the low byte of BC. Add it to FF00.'],
    [0xF2,0,s=>0xFF00+(s.BC&255),()=>'This is LDH [C]: C is the low byte of BC. Add it to FF00.']];
  function mount(el){
    const prompt=document.createElement('p'), form=document.createElement('p'), out=document.createElement('p'), tally=document.createElement('p');
    out.setAttribute('aria-live','polite'); tally.className='quiz-score';
    const input=document.createElement('input'), btn=document.createElement('button');
    input.size=6; input.setAttribute('aria-label','Address, in hex'); input.style.font=btn.style.font='inherit';
    form.append('Address = ',input,' ',btn); el.append(prompt,form,out,tally);
    let s,op,solved,tried,right=0,seen=0;
    function next(){
      const ram=()=>0xC000+rnd(0x1000);
      op=OPS[rnd(OPS.length)]; s={BC:ram(),DE:ram(),HL:ram(),SP:0xDFF0,lo:0x80+rnd(0x7F),hi:0xC0+rnd(16)};
      solved=tried=false; input.value=''; btn.textContent='Check'; out.textContent='';
      const bytes=[op[0],s.lo,s.hi].slice(0,1+op[1]).map(b=>hex(b,2)).join(' ');
      prompt.innerHTML=['BC','DE','HL','SP'].map(k=>`${k} = <code>${hex(s[k],4)}</code>`).join(', ')+`. The CPU runs <code>${bytes}</code>. Which address does it read or write?`;
    }
    function check(){
      if(solved) return next();
      const v=input.value.trim().replace(/^(0x|\$)/i,'');
      if(!/^[0-9a-f]{1,4}$/i.test(v)){ out.textContent='Type an address in hex, like C123.'; return; }
      const ok=parseInt(v,16)===op[2](s);
      if(!tried){ seen++; if(ok) right++; tried=true; }
      tally.textContent=`First-try: ${right} / ${seen}`;
      if(ok){ solved=true; btn.textContent='Next'; out.textContent='Correct. '+(op[0]&0x0F&&op[0]<0x40&&op[0]>=0x20?`HL is ${hex(s.HL+(op[0]<0x30?1:-1),4)} afterwards.`:'HL stays the same.'); }
      else out.textContent='Not yet. '+op[3]();
    }
    btn.onclick=check; input.onkeydown=e=>{ if(e.key==='Enter') check(); };
    next();
  }
  document.addEventListener('DOMContentLoaded',()=>document.querySelectorAll('[data-address-drill]').forEach(mount));
})();
