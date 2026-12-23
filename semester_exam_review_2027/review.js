/* Algebra 1 interactive review. Static, server-free, no accounts or grades. */
(function () {
  'use strict';
  const CONTENT = window.Alg1SemesterReviewData;
  if (!CONTENT) return;
  const keys = ['3.1','3.2','3.3','4a.1','4a.2','4a.3'];
  const slug = lg => 'lg_' + lg.replace('.','_') + '.html';
  const baseKey = 'alg1-2027-semester-review-';
  const el = (tag, cls, text) => { const out=document.createElement(tag); if(cls)out.className=cls; if(text!==undefined)out.textContent=text; return out; };
  const esc = x => String(x).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const saved = fid => { try { return localStorage.getItem(baseKey + fid) === '1'; } catch(e) { return false; } };
  const save = (fid,yes) => { try{ if(yes)localStorage.setItem(baseKey+fid,'1'); else localStorage.removeItem(baseKey+fid); }catch(e){} };
  const typeset = (...nodes) => {
    if(!window.MathJax?.typesetPromise)return Promise.resolve();
    const ready=window.MathJax.startup?.promise||Promise.resolve();
    return ready.then(()=>window.MathJax.typesetPromise(nodes.filter(Boolean))).catch(err => console.warn('Math display:',err));
  };
  const math = tex => '\\(' + tex + '\\)';
  function renderIndex(){
    for (const key of keys) {
      const lg=CONTENT.goals[key], chapter=key.startsWith('3.')?'ch3-list':'ch4-list';
      const host=document.getElementById(chapter);
      if (!host) continue;
      const completed=lg.exercises.filter(ex=>saved(ex.family_id)).length;
      const a=el('a','goal-link');a.href=slug(key);
      a.innerHTML=`<span class="goal-number">LG ${esc(key)}</span><h3>${esc(lg.title)}</h3><p>${esc(lg.ican)}</p><div class="goal-foot"><span>${lg.exercises.length} EX + ${lg.exercises.length} You Try Its</span><span>${completed}/${lg.exercises.length} reviewed →</span></div>`;
      host.appendChild(a);
    }
  }
  function renderNav(current){
    const nav=document.getElementById('lg-nav');if(!nav)return;
    for(const lg of keys){const a=el('a',lg===current?'active':'');a.href=slug(lg);a.textContent='LG '+lg;if(lg===current)a.setAttribute('aria-current','page');nav.appendChild(a);}
  }
  function rowHTML(step,i,last){
    return `<div class="step-row ${last?'final-step':''}"><div class="step-num">${last?'ANSWER':'STEP '+(i+1)}</div><div class="step-action">${esc(step.action)}</div><div class="step-equation">${math(step.math)}</div></div>`;
  }
  function iconComplete(card, yes){const label=card.querySelector('.completion-indicator');if(label)label.textContent=yes?'Reviewed ✓':'Not marked reviewed';}
  function prepareStartingValueTables(body){
    // Capture the original TeX values before MathJax typesets the table cells.
    body.querySelectorAll('.question-block .bank-content table').forEach(table=>{
      const rows=table.rows;
      if(rows.length<2)return;
      const xCells=Array.from(rows[0].cells), yCells=Array.from(rows[1].cells);
      for(let i=1;i<xCells.length;i++){
        const raw=xCells[i].textContent.trim();
        if(!/^\\\(0\\\)$/.test(raw) && raw!=='0')continue;
        const yRaw=yCells[i]?.textContent.trim()||'';
        if(!yRaw)return;
        table.dataset.startColumn=String(i);
        const note=document.createElement('div');note.className='starting-value-note';note.hidden=true;
        const value=yRaw.replace(/^\\\(|\\\)$/g,'');
        note.textContent='Starting value: when x = 0, y = '+value+' (so b = '+value+').';
        table.insertAdjacentElement('afterend',note);
        break;
      }
    });
  }
  function highlightStartingValues(body,ex,stepIndex){
    const action=ex.steps[stepIndex]?.action||'';
    const active=/starting value.*x\s*=\s*0|b at x\s*=\s*0|starting values where x\s*=\s*0/i.test(action);
    body.querySelectorAll('.question-block table[data-start-column]').forEach(table=>{
      const n=Number(table.dataset.startColumn);
      for(const row of [table.rows[0],table.rows[1]]){
        Array.from(row?.cells||[]).forEach((cell,i)=>cell.classList.toggle('starting-value-cell',active&&i===n));
      }
      const note=table.nextElementSibling;
      if(note?.classList.contains('starting-value-note'))note.hidden=!active;
    });
  }
  function renderCard(ex,i){
    const d=el('details','review-card');d.id='example-'+(i+1);
    const summary=el('summary');
    summary.innerHTML=`<span class="card-index">${i+1}</span><span class="summary-title"><strong>${esc(ex.title)}</strong><span>${i<3?'Foundation':'Deeper application'} · Worked example + independent practice</span></span><span class="chip ${i<3?'':'deep'}">Level ${ex.level}</span><span class="chevron" aria-hidden="true">›</span>`;
    d.appendChild(summary);
    const body=el('div','card-body');
    const readGivenGraph=!!(ex.graph && ex.graph.mode==='given');
    const areaHTML=ex.area_model ? `<div class="area-section"><div class="area-heading">Generic rectangle <span>Row × column = cell product</span></div><div class="area-model ex-area" aria-label="Worked generic rectangle"></div></div>` : '';
    const stepPanelHTML=`<div class="step-panel"><div class="step-top"><span>Worked steps</span><span class="step-counter"></span></div><div class="step-list" aria-live="polite"></div></div>`;
    const stepButtonsHTML=`<div class="buttons step-buttons"><button class="btn primary next-step" type="button">Show next step ↓</button><button class="btn reset" type="button">↺ Start again</button></div>`;
    const workedHTML=ex.graph ? `<div class="worked-graph-layout"><div class="worked-graph-steps">${stepPanelHTML}</div><div class="worked-graph-visual">${stepButtonsHTML}<div class="graph-board example-graph" aria-label="Progressive coordinate graph"></div><p class="graph-stage-hint">${readGivenGraph?'The line is provided. Follow the calculations to find its features.':'Each revealed step adds to the graph.'}</p></div></div>` : `${areaHTML}${stepPanelHTML}${stepButtonsHTML}`;
    body.innerHTML=`<h3 class="section-label">EX — Follow the worked example</h3><div class="question-block"><div class="bank-content">${ex.example_html}</div>${ex.review_adaptation?'<p class="adaptation-note">Table values adapted for review practice; the original approved bank questions remain unchanged.</p>':''}</div>${workedHTML}<h3 class="work-title">You Try It — Solve independently</h3><div class="yti-block"><div class="bank-content">${ex.yti_html}</div></div>${ex.area_model?'<div class="area-section"><div class="area-heading">Your generic rectangle <span>Fill the cells before checking</span></div><div class="area-model yti-area" aria-label="Blank generic rectangle for independent practice"></div></div>':''}${ex.graph?`<div class="graph-layout"><div class="graph-board yti-graph" aria-label="${readGivenGraph?'Given line for finding the equation':'Blank interactive graph for You Try It'}"></div><div class="graph-note"><strong>Try it first.</strong><p>${readGivenGraph?'Read the given graph and calculate the equation before checking.':'Use a finger, stylus or mouse to sketch directly on the grid. Then check the answer and compare your line.'}</p>${readGivenGraph?'':'<div class="graph-actions"><button class="btn clear-ink" type="button">Clear my graph</button></div>'}</div></div>`:''}<p class="yti-hint">Work on paper or in your notes before choosing Check answer. No grade is recorded.</p><div class="buttons"><button type="button" class="btn check-answer">Check answer</button></div><div class="answer-panel" hidden><strong>Answer for your You Try It</strong><div class="answer-text"></div></div><div class="complete-row"><label><input type="checkbox" class="mark-reviewed"/> <span class="completion-indicator">Not marked reviewed</span></label><span class="source-note">Practice family ${esc(ex.family_id)} · EX ${esc(ex.example_id)} · YTI ${esc(ex.yti_id)}${ex.review_adaptation?' · Review-only table adaptation':''}</span></div>`;
    d.appendChild(body);
    prepareStartingValueTables(body);
    let shown=1;
    const list=body.querySelector('.step-list'), next=body.querySelector('.next-step'), counter=body.querySelector('.step-counter');
    const renderSteps=(doTypeset=true)=>{
      list.innerHTML=ex.steps.slice(0,shown).map((step,index)=>rowHTML(step,index,index===ex.steps.length-1)).join('');
      highlightStartingValues(body,ex,shown-1);
      counter.textContent=shown+' / '+ex.steps.length;
      next.disabled=shown===ex.steps.length;
      next.textContent=shown===ex.steps.length?'All steps shown ✓':'Show next step ↓';
      if(ex.graph){const graph=body.querySelector('.example-graph');graph.innerHTML=makeGraph(ex.graph.ex,shown-1,ex.steps.length,false,readGivenGraph);}
      if(ex.area_model){const area=body.querySelector('.ex-area'),width=ex.area_model.ex.cols.length;area.innerHTML=makeArea(ex.area_model.ex,shown===1?0:(shown===2?width:2*width));if(doTypeset)typeset(area);}
      if(doTypeset){
        typeset(list).then(()=>{
          // Preserve every prior step; reveal the newest result within the left pane.
          const panel=body.querySelector('.worked-graph-steps .step-panel');
          if(panel && shown>1)panel.scrollTop=panel.scrollHeight;
        });
      }
    };
    next.addEventListener('click',()=>{if(shown<ex.steps.length){shown++;renderSteps();}});
    body.querySelector('.reset').addEventListener('click',()=>{shown=1;renderSteps();});
    const ans=body.querySelector('.answer-panel');
    body.querySelector('.check-answer').addEventListener('click',e=>{
      ans.hidden=!ans.hidden;e.currentTarget.textContent=ans.hidden?'Check answer':'Hide answer';
      if(!ans.hidden){ans.querySelector('.answer-text').innerHTML=esc(ex.yti_answer).replace(/\n/g,'<div class="answer-line"></div>');typeset(ans);}
      if(ex.graph&&!readGivenGraph){const overlay=body.querySelector('.yti-graph .graph-answer-overlay');if(overlay)overlay.hidden=ans.hidden;}
      if(ex.area_model){const model=body.querySelector('.yti-area');model.innerHTML=makeArea(ex.area_model.yti,ans.hidden?0:99);typeset(model);}
    });
    const box=body.querySelector('.mark-reviewed');box.checked=saved(ex.family_id);iconComplete(d,box.checked);
    box.addEventListener('change',()=>{save(ex.family_id,box.checked);iconComplete(d,box.checked);});
    renderSteps(false);
    if(ex.area_model){body.querySelector('.yti-area').innerHTML=makeArea(ex.area_model.yti,0);}
    if(ex.graph){const target=body.querySelector('.yti-graph');target.innerHTML=makeGraph(ex.graph.yti,0,99,true,readGivenGraph);if(!readGivenGraph){attachDrawing(target);body.querySelector('.clear-ink').addEventListener('click',()=>{target.querySelector('.graph-freehand').replaceChildren();});}}
    d.addEventListener('toggle',()=>{if(d.open)typeset(d);});
    return d;
  }
  // Generic rectangles use approved Practice-family expressions. Students see a blank
  // rectangle until they independently check the parallel You Try It.
  function makeArea(model, count){
    const ths=model.cols.map(x=>`<th scope="col">${math(x)}</th>`).join('');
    let visible=0;
    const rows=model.rows.map((row,i)=>{
      const cells=model.cells[i].map(term=>{
        const fill=visible++<count;
        return `<td class="area-cell ${fill?'filled':'blank'}">${fill?math(term):'<span aria-hidden="true">&nbsp;</span>'}</td>`;
      }).join('');
      return `<tr><th scope="row">${math(row)}</th>${cells}</tr>`;
    }).join('');
    return `<div class="area-scroll"><table class="area-table"><thead><tr><th class="area-corner" aria-label="multiply"></th>${ths}</tr></thead><tbody>${rows}</tbody></table></div>`;
  }
  // SVG coordinate plane with range [-12,12] on both axes. Every graph renders from the blank state.
  const SIZE=420, PAD=38, SCALE=(SIZE-2*PAD)/24;
  const sx=x=>PAD+(x+12)*SCALE, sy=y=>PAD+(12-y)*SCALE;
  function pmark(point, index){
    const [x,y]=point;
    const ax=x>8?-8:8, ay=y>9?18:-9;
    return `<circle class="graph-point" cx="${sx(x)}" cy="${sy(y)}" r="5.5"/><text class="graph-label" x="${sx(x)+ax}" y="${sy(y)+ay}" text-anchor="${ax<0?'end':'start'}">(${fmt(x)}, ${fmt(y)})</text>`;
  }
  function fmt(n){return Number.isInteger(n)?String(n):String(Number(n.toFixed(2)));}
  function lineEdges(m,b){
    let points=[[-12,m*-12+b],[12,m*12+b]];
    if(m!==0)points.push([(-12-b)/m,-12],[(12-b)/m,12]);
    points=points.filter(([x,y])=>x>=-12-1e-7&&x<=12+1e-7&&y>=-12-1e-7&&y<=12+1e-7);
    const distinct=[];for(const p of points)if(!distinct.some(q=>Math.hypot(p[0]-q[0],p[1]-q[1])<1e-6))distinct.push(p);
    if(distinct.length<2)return null;
    distinct.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);return[distinct[0],distinct[distinct.length-1]];
  }
  function fullLine(g){
    const pts=lineEdges(g.m,g.b);if(!pts)return '';
    const [a,b]=pts;const x1=sx(a[0]),y1=sy(a[1]),x2=sx(b[0]),y2=sy(b[1]);
    const dx=x2-x1,dy=y2-y1,len=Math.hypot(dx,dy),ux=dx/len,uy=dy/len,wx=-uy,wy=ux;
    const tip=(x,y,sgn)=>{const xx=x-ux*sgn*13,yy=y-uy*sgn*13;return `<path class="graph-line" d="M${xx+wx*6},${yy+wy*6} L${x},${y} L${xx-wx*6},${yy-wy*6}"/>`;};
    return `<path class="graph-line" d="M${x1},${y1} L${x2},${y2}"/>${tip(x1,y1,-1)}${tip(x2,y2,1)}`;
  }
  function makeGraph(g,stage,nsteps,isYti,readGivenGraph=false){
    let grid='';
    for(let v=-12;v<=12;v++){
      grid+=`<line class="${v===0?'graph-axis':'graph-grid-line'}" x1="${sx(v)}" y1="${PAD}" x2="${sx(v)}" y2="${SIZE-PAD}"/>`;
      grid+=`<line class="${v===0?'graph-axis':'graph-grid-line'}" x1="${PAD}" y1="${sy(v)}" x2="${SIZE-PAD}" y2="${sy(v)}"/>`;
      if(v!==0 && v%5===0){grid+=`<text class="graph-tick" x="${sx(v)}" y="${sy(0)+17}" text-anchor="middle">${v}</text>`;grid+=`<text class="graph-tick" x="${sx(0)-7}" y="${sy(v)+4}" text-anchor="end">${v}</text>`;}
    }
    grid+=`<text class="graph-tick" x="${sx(0)-8}" y="${sy(0)+16}" text-anchor="end">0</text><text class="graph-tick" x="${SIZE-PAD+9}" y="${sy(0)-6}">x</text><text class="graph-tick" x="${sx(0)+7}" y="${PAD-9}">y</text>`;
    const staged=Array.isArray(g.stage_point_counts)?g.stage_point_counts[Math.min(stage,g.stage_point_counts.length-1)]:stage;
    const pcount=readGivenGraph?g.points.length:(isYti?0:Math.min(staged,g.points.length));
    const lineVisible=readGivenGraph||(!isYti&&stage===nsteps-1);
    let plotted='';
    if(pcount>=2&&!readGivenGraph){const a=g.points[0],b=g.points[1];plotted+=`<path class="graph-run" d="M${sx(a[0])},${sy(a[1])} L${sx(b[0])},${sy(a[1])} L${sx(b[0])},${sy(b[1])}"/>`;}
    for(let i=0;i<pcount;i++)plotted+=pmark(g.points[i],i);
    const completed=fullLine(g)+g.points.map((p,i)=>pmark(p,i)).join('');
    return `<svg class="${isYti&&!readGivenGraph?'draw-surface':''}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SIZE} ${SIZE}" role="img" aria-label="${readGivenGraph?'Given graph with line and labeled points':(isYti?'Blank coordinate grid for independent practice':'Progressively revealed graph with plotted points')}"><title>${readGivenGraph?'Given line to read':'Graph shown step by step'}</title><rect x="0" y="0" width="420" height="420" fill="white"/><g>${grid}</g><g class="graph-worked">${lineVisible?fullLine(g):''}${plotted}</g>${isYti&&!readGivenGraph?`<g class="graph-freehand" pointer-events="none"></g><g class="graph-answer-overlay graph-answer-ink" hidden pointer-events="none">${completed}</g>`:''}</svg>`;
  }
  function attachDrawing(target){
    const svg=target.querySelector('svg');const g=svg.querySelector('.graph-freehand');
    let path=null, active=null;
    const pt=e=>{const r=svg.getBoundingClientRect();return [(e.clientX-r.left)*SIZE/r.width,(e.clientY-r.top)*SIZE/r.height];};
    svg.addEventListener('pointerdown',e=>{if(active!==null)return;active=e.pointerId;try{svg.setPointerCapture(active);}catch(_e){}const [x,y]=pt(e);path=document.createElementNS('http://www.w3.org/2000/svg','path');path.setAttribute('class','graph-ink');path.setAttribute('d',`M${x},${y}`);g.appendChild(path);e.preventDefault();});
    svg.addEventListener('pointermove',e=>{if(e.pointerId!==active||!path)return;const[x,y]=pt(e);path.setAttribute('d',path.getAttribute('d')+` L${x},${y}`);e.preventDefault();});
    const end=e=>{if(active===e.pointerId){active=null;path=null;}};svg.addEventListener('pointerup',end);svg.addEventListener('pointercancel',end);
  }
  function renderGoal(lg){
    const data=CONTENT.goals[lg];if(!data)return;
    const title=document.getElementById('goal-title');title.textContent='LG '+lg+' — '+data.title;
    document.title='LG '+lg+' | Algebra 1 Semester Exam Review';
    const sub=document.getElementById('goal-ican');sub.textContent=data.ican;
    const day=document.getElementById('exam-day');day.textContent=lg.startsWith('3.')?'Thursday • Chapter 3 Exam':'Friday • Chapter 4a Exam';
    renderNav(lg);
    const host=document.getElementById('exercises');data.exercises.forEach((ex,i)=>host.appendChild(renderCard(ex,i)));
    const n=keys.indexOf(lg),next=document.getElementById('next-lg');
    if(n<keys.length-1){next.href=slug(keys[n+1]);next.textContent='Next: LG '+keys[n+1]+' →';}else{next.href='index.html';next.textContent='Return to review index →';}
    // Closed examples are typeset only when opened for faster iPad loading.
  }
  document.addEventListener('DOMContentLoaded',()=>{
    if(document.body.dataset.goal)renderGoal(document.body.dataset.goal);else renderIndex();
  });
})();
