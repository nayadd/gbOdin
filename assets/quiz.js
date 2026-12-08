// Reusable quiz. Usage: <div data-quiz="ID"></div> and window.QUIZZES = {ID:[{q, options:[...], answer:index, why}]}
// Retry: wrong answers can be retried; the first click is the one scored.
(function(){
  function render(el, qs){
    let score=0, done=0;
    const tally=document.createElement('div'); tally.className='quiz-score';
    qs.forEach((item,i)=>{
      const box=document.createElement('div'); box.className='quiz-q';
      box.innerHTML=`<p><strong>${i+1}.</strong> ${item.q}</p>`;
      let first=true;
      const why=document.createElement('div'); why.className='why';
      item.options.forEach((opt,j)=>{
        const b=document.createElement('button'); b.innerHTML=opt;
        b.onclick=()=>{
          if(j===item.answer){
            b.classList.add('right'); box.querySelectorAll('button').forEach(x=>x.disabled=true);
            if(first) score++; done++; why.innerHTML=item.why||'';
            tally.textContent=`Score: ${score} / ${qs.length} first-try`+(done===qs.length?' (done)':'');
          } else { b.classList.add('wrong'); b.disabled=true; }
          first=false;
        };
        box.appendChild(b);
      });
      box.appendChild(why); el.appendChild(box);
    });
    el.appendChild(tally);
  }
  document.addEventListener('DOMContentLoaded',()=>{
    document.querySelectorAll('[data-quiz]').forEach(el=>render(el,(window.QUIZZES||{})[el.dataset.quiz]||[]));
  });
})();
