// Stack walkthrough: predict SP and PC after each instruction, and watch the stack change. Usage: <div data-stack-walk></div>
(function(){
  const hex=(n,w)=>n.toString(16).toUpperCase().padStart(w,'0');
  // Each step: the instruction, then the state after it runs.
  const STEPS=[
    {at:0x0153,asm:'PUSH BC',bytes:'C5',sp:0xDFFE,pc:0x0154,mem:{0xDFFF:0x12,0xDFFE:0x34},note:'SP moved down 2, then BC was written there.',hint:'PUSH moves SP down by 2 bytes. The instruction itself is 1 byte long.'},
    {at:0x0154,asm:'CALL 0200',bytes:'CD 00 02',sp:0xDFFC,pc:0x0200,mem:{0xDFFD:0x01,0xDFFC:0x57},note:'0157, the address after the CALL, is now on top. Then it jumped.',hint:'CALL pushes 2 bytes, then jumps to its address.'},
    {at:0x0200,asm:'RET',bytes:'C9',sp:0xDFFE,pc:0x0157,mem:{},note:'It popped 0157 into PC.',hint:'RET pops 2 bytes into PC. Which address is on top of the stack?'},
    {at:0x0157,asm:'POP DE',bytes:'D1',sp:0xE000,pc:0x0158,mem:{},note:'DE is now 1234, the value BC had. The old bytes are still in memory, but below SP, so they no longer count.',hint:'POP reads 2 bytes, then moves SP back up by 2.'}];
  function mount(el){
    const mk=t=>document.createElement(t);
    const prompt=mk('p'), table=mk('table'), form=mk('p'), out=mk('p');
    out.setAttribute('aria-live','polite');
    const field=l=>{ const i=mk('input'); i.size=5; i.style.font='inherit'; i.setAttribute('aria-label',l+' afterwards, in hex'); form.append(l+' = ',i,' '); return i; };
    const sp=field('SP'), pc=field('PC'), btn=mk('button'); btn.style.font='inherit'; form.append(btn);
    el.append(prompt,table,form,out);
    let i,mem,done;
    function draw(top){
      let rows='<tr><th>Address</th><th>Byte</th><th></th></tr>';
      for(let a=0xE000;a>=0xDFFC;a--) rows+=`<tr><td><code>${hex(a,4)}</code></td><td>${a in mem?`<code>${hex(mem[a],2)}</code>`:'–'}</td><td>${a===top?'← SP':''}</td></tr>`;
      table.innerHTML=rows;
    }
    function show(){
      const s=STEPS[i]; done=false; sp.value=pc.value=''; out.textContent=''; btn.textContent='Check';
      prompt.innerHTML=`Step ${i+1} of ${STEPS.length}. BC = <code>1234</code>. The CPU runs <code>${hex(s.at,4)}: ${s.bytes}</code>, <strong>${s.asm}</strong>. Where are SP and PC afterwards?`;
      draw(i?STEPS[i-1].sp:0xE000);
    }
    function start(){ i=0; mem={}; show(); }
    const read=f=>parseInt(f.value.trim().replace(/^(0x|\$)/i,''),16);
    function check(){
      if(done){ if(++i<STEPS.length) show(); else start(); return; }
      const s=STEPS[i], a=read(sp)===s.sp, b=read(pc)===s.pc;
      if(a&&b){ done=true; Object.assign(mem,s.mem); draw(s.sp); out.textContent='Correct. '+s.note; btn.textContent=i<STEPS.length-1?'Next':'Start again'; }
      else out.textContent=`Not yet: look again at ${!a&&!b?'both':a?'PC':'SP'}. ${s.hint}`;
    }
    btn.onclick=check; [sp,pc].forEach(f=>f.onkeydown=e=>{ if(e.key==='Enter') check(); });
    start();
  }
  document.addEventListener('DOMContentLoaded',()=>document.querySelectorAll('[data-stack-walk]').forEach(mount));
})();
