window.IA_CFG=Object.assign({"rest":"/wp-json/","forms":{"Call back":1,"Free SEO audit":2,"Money leak audit":3,"Meeting request":4},"chatUrl":"","mediaBase":"https://media.impressionsportal.com/impressions-agency/site/ia-","media":{"intro-4k.mp4":"https://media.impressionsportal.com/impressions-agency/site/ia-intro-hd.mp4"}},window.IA_CFG||{});
/* Impressions site script (WordPress). Built by pages/build-js.py from design v46. */
(function(){
  const CFG=window.IA_CFG||{};
  const media=f=>(CFG.media&&CFG.media[f])||((CFG.mediaBase||'')+f);
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const fmt=n=>'$'+Math.round(n).toLocaleString('en-US');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ---------- scroll ease-in (elements stay visible at rest) ---------- */
  const io='IntersectionObserver' in window && !reduce ? new IntersectionObserver(es=>{
    es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} });
  },{rootMargin:'0px 0px 60px 0px'}) : null;
  function armReveal(page){
    if(!io) return;
    const vh=innerHeight;
    page.querySelectorAll('.head,.eq,.vs-col,.why,.tcard,.step,.cta-band,.card,.kpi,.plan,.calc,.sstep,.feat,.app,details,.big-fix').forEach((el,i)=>{
      el.classList.remove('in');
      if(el.getBoundingClientRect().top > vh){ el.style.animationDelay = ((i%4)*70)+'ms'; io.observe(el); }
    });
  }


  /* ---------- services dropdown ---------- */
  const ddBtn=document.getElementById('ddBtn'), ddMenu=document.getElementById('ddMenu');
  function closeDD(){ ddMenu.hidden=true; ddBtn.setAttribute('aria-expanded','false'); }
  ddBtn.addEventListener('click',e=>{ e.stopPropagation(); const o=ddMenu.hidden; ddMenu.hidden=!o; ddBtn.setAttribute('aria-expanded',o); });
  document.addEventListener('click',e=>{ if(!ddMenu.hidden && !ddMenu.contains(e.target)) closeDD(); });
  addEventListener('keydown',e=>{ if(e.key==='Escape') closeDD(); });

  /* footer glass logo spotlight */
  (function(){
    const g=$('#ftGiant'); if(!g) return;
    let tx=.3, ty=.5, cx=.3, cy=.5, hover=false, raf=0, vis=false, t0=performance.now();
    const set=()=>{ g.style.setProperty('--mx',(cx*100).toFixed(2)+'%'); g.style.setProperty('--my',(cy*100).toFixed(2)+'%'); };
    if(reduce){ set(); return; }
    function loop(now){
      if(!hover){ const t=(now-t0)/1000; tx=.5+.42*Math.sin(t*.45); ty=.5+.18*Math.sin(t*.9); }
      cx+=(tx-cx)*.12; cy+=(ty-cy)*.12; set();
      raf=vis?requestAnimationFrame(loop):0;
    }
    const foot=g.closest('footer');
    foot.addEventListener('pointermove',e=>{ if(e.pointerType==='touch') return; const r=g.getBoundingClientRect(); hover=true; tx=(e.clientX-r.left)/r.width; ty=(e.clientY-r.top)/r.height; });
    foot.addEventListener('pointerleave',()=>{ hover=false; t0=performance.now()-Math.asin(Math.max(-1,Math.min(1,(cx-.5)/.42)))/.45*1000; });
    new IntersectionObserver(es=>{ vis=es[0].isIntersecting; if(vis&&!raf) raf=requestAnimationFrame(loop); }).observe(g);
  })();
  document.addEventListener('click',e=>{
    const a=e.target.closest('[data-scroll]'); if(!a) return;
    e.preventDefault(); const el=document.getElementById(a.dataset.scroll); if(!el) return;
    if(a.dataset.scroll==='who'&&stageEl&&!stageEl.classList.contains('static')){ const navh=0; scrollTo({top:stageEl.getBoundingClientRect().top+scrollY-navh+(stageEl.offsetHeight-stagePin.offsetHeight)*.96,behavior:reduce?'auto':'smooth'}); return; }
    scrollTo({top:el.getBoundingClientRect().top+scrollY-84,behavior:reduce?'auto':'smooth'});
  });
  /* ---------- free SEO audit ---------- */
  (function(){
    const f=$('#saForm'); if(!f) return;
    let st=0; const steps=[...f.querySelectorAll('.sa-step')], lis=[...f.querySelectorAll('.sa-steps li')], msg=$('#saMsg');
    function go(n){
      st=n; steps.forEach((x,i)=>x.hidden=i!==n);
      lis.forEach((l,i)=>{ l.classList.toggle('on',i===n); l.classList.toggle('done',i<n); });
      $('#saBar').style.width=((n+1)/3*100)+'%';
      $('#saBack').hidden=n===0; $('#saNext').hidden=n===2; $('#saSend').hidden=n!==2; msg.hidden=true;
      const t=f.getBoundingClientRect().top; if(t<70) scrollTo({top:t+scrollY-90,behavior:reduce?'auto':'smooth'});
      if(n>0){ const first=steps[n].querySelector('input,select,textarea'); if(first) first.focus({preventScroll:true}); }
    }
    $('#saNext').addEventListener('click',()=>{
      if(st===0){
        const miss=['saName','saBiz','saPhone'].filter(id=>!$('#'+id).value.trim());
        if(miss.length){ msg.hidden=false; msg.className='msg err'; msg.textContent='Add your name, business and phone so we can send your audit.'; $('#'+miss[0]).focus(); return; }
      }
      go(st+1);
    });
    $('#saBack').addEventListener('click',()=>go(st-1));
    f.addEventListener('keydown',e=>{ if(e.key==='Enter'&&e.target.tagName!=='TEXTAREA'&&st<2){ e.preventDefault(); $('#saNext').click(); } });
    f.addEventListener('submit',async e=>{
      e.preventDefault(); if(st<2){ $('#saNext').click(); return; }
      const v=id=>$('#'+id).value.trim();
      const r=n=>{ const x=f.querySelector(`input[name="${n}"]:checked`); return x?x.value:''; };
      const ch=[...f.querySelectorAll('input[name="saCh"]:checked')].map(x=>x.value);
      const btn=$('#saSend'); btn.disabled=true; btn.textContent='Sending…';
      const lines=[`Website: ${v('saSite')||'—'}`,`Industry: ${v('saInd')||'—'} · Towns: ${v('saTowns')||'—'}`,
        `Runs marketing: ${r('saWho')||'—'} · Spend/mo: ${v('saSpend')||'—'}`,`Uses: ${ch.join(', ')||'—'}`,
        `Knows call sources: ${r('saKnow')||'—'}`,`Headache: ${v('saPain')||'—'}`,`Wants more: ${v('saMore')||'—'}`,
        `Revenue goal: ${v('saRev')||'—'} · Timing: ${v('saWhen')||'—'}`];
      const ok=await saveLead({type:'Free SEO audit',name:v('saName'),biz:v('saBiz'),phone:v('saPhone'),email:v('saEmail'),trade:v('saInd'),summary:lines.join('\n')});
      btn.disabled=false; btn.textContent='Send My Free SEO Audit →';
      if(!ok){ msg.hidden=false; msg.className='msg err'; msg.textContent='We couldn’t send that. Call or text 931.535.5673.'; return; }
      f.hidden=true; $('#saDoneH').textContent=`Got it, ${v('saName').split(' ')[0]}.`; $('#saDone').hidden=false;
    });
  })();
  /* videos: load only on the page being viewed; fade in once playable */
  function playVideos(page){
    $$('video.bg-video').forEach(v=>{ if(!page.contains(v)) v.pause(); });
    page.querySelectorAll('video.bg-video[data-src]').forEach(v=>{
      if(reduce) return;
      if(!v.src){ v.src=media(v.dataset.src); v.addEventListener('canplay',()=>v.classList.add('ready'),{once:true}); v.addEventListener('error',()=>v.remove(),{once:true}); }
      const p=v.play(); if(p&&p.catch) p.catch(()=>{});
    });
  }
  /* ---------- mobile menu ---------- */
  const burger=$('#burger'), mm=$('#mmenu');
  function closeMenu(){ mm.classList.remove('open'); burger.setAttribute('aria-expanded','false'); }
  burger.onclick=()=>{ mm.style.top=(document.querySelector('.nav-pill').getBoundingClientRect().bottom+10)+'px'; mm.style.maxHeight='calc(100vh - '+mm.style.top+' - 8px)'; const o=!mm.classList.contains('open'); mm.classList.toggle('open',o); burger.setAttribute('aria-expanded',o); };

  /* ---------- tabs (generic) ---------- */
  $$('[data-tabs]').forEach(list=>{
    const btns=[...list.querySelectorAll('[data-t]')];
    btns.forEach(b=>b.onclick=()=>{
      btns.forEach(x=>{ x.setAttribute('aria-selected',x===b); const p=$(`[data-panel="${x.dataset.t}"]`); p.hidden = x!==b; });
      const p=$(`[data-panel="${b.dataset.t}"]`); p.style.animation='none'; p.offsetHeight; p.style.animation='';
    });
  });

  function closeL(){}
  /* ---------- booking drawer ---------- */
  const dr=$('#drawer'), sc=$('#scrim');
  let lastFocus=null;
  function openD(){ lastFocus=document.activeElement; closeMenu(); dr.classList.add('open'); sc.classList.add('open'); dr.setAttribute('aria-hidden','false'); setTimeout(()=>$('#fName').focus(),350); }
  function closeD(){ dr.classList.remove('open'); sc.classList.remove('open'); dr.setAttribute('aria-hidden','true'); lastFocus&&lastFocus.focus&&lastFocus.focus(); }
  document.addEventListener('click',e=>{ if(e.target.closest('[data-book]')){ e.preventDefault(); openD(); } });
  $('#closeD').onclick=closeD; sc.onclick=()=>{closeD();closeL();};
  addEventListener('keydown',e=>{ if(e.key==='Escape'){ closeD(); closeL(); closeMenu(); } });
  $('#copyBtn').onclick=()=>{
    const b=$('#copyBtn');
    (navigator.clipboard?navigator.clipboard.writeText('931.535.5673'):Promise.reject()).then(()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy number',1500);})
    .catch(()=>{const r=document.createRange();r.selectNodeContents($('#phone'));const s=getSelection();s.removeAllRanges();s.addRange(r);});
  };

  const siteNav=$('#siteNav'); const navScroll=()=>siteNav.classList.toggle('scrolled',scrollY>40);
  addEventListener('scroll',navScroll,{passive:true}); navScroll();
  document.addEventListener('click',e=>{
    if(e.target.closest('#ftTop')){ scrollTo({top:0,behavior:reduce?'auto':'smooth'}); }
  });
  (function(){ const p=location.pathname.replace(/\/?$/,'/');
    $$('#siteNav .links>a,#siteNav .dd-menu a').forEach(a=>{ if(a.getAttribute('href')===p) a.setAttribute('aria-current','page'); });
    if(/^\/(services|tech)\//.test(p)&&ddBtn) ddBtn.classList.add('on'); })();
  document.addEventListener('click',e=>{ const b=e.target.closest('[data-href]'); if(b){ e.preventDefault(); location.href=b.dataset.href; } });
  (()=>{ if(!document.querySelector('#rpt')) return;
  /* ---------- report toggle ---------- */
  const rpt=$('#rpt'); let rptTouched=false;
  function setReport(m,auto){
    if(!auto){ rptTouched=true; rpt.classList.remove('counting'); }
    if(rpt.dataset.mode===m) return;
    rpt.dataset.mode=m;
    rpt.querySelectorAll('.rpt-switch button').forEach(b=>b.setAttribute('aria-selected',b.dataset.m===m));
    rpt.querySelectorAll('.rpt-view').forEach(v=>{ v.hidden=v.dataset.v!==m; if(!v.hidden){ v.style.animation='none'; v.offsetHeight; v.style.animation=''; } });
    if(m==='us' && !reduce){
      const el=rpt.querySelector('[data-count]'), end=+el.dataset.count, t0=performance.now();
      const step=t=>{ const k=Math.min(1,(t-t0)/900), e=1-Math.pow(1-k,3); el.textContent=fmt(end*e); if(k<1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }
  }
  rpt.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>setReport(b.dataset.m));
  const cr=$('#closeRate');
  cr.addEventListener('input',()=>{ rptTouched=true; const r=+cr.value/100, won=28600*r;
    $('#closeOut').textContent=cr.value+'%'; $('#closeWon').textContent=fmt(Math.round(won/100)*100); $('#closeX').textContent=Math.round(won/599)+'x'; });
  if('IntersectionObserver' in window && !reduce){
    const ro=new IntersectionObserver(es=>{ if(es[0].isIntersecting){ ro.disconnect(); if(rptTouched) return; rpt.classList.add('counting'); setTimeout(()=>{ rpt.classList.remove('counting'); if(!rptTouched) setReport('us',true); },4000); } },{threshold:.3});
    ro.observe(rpt);
  }

  })();
  /* ---------- leads -> Gravity Forms (REST submissions endpoint) ---------- */
  async function saveLead(lead){
    const id=(CFG.forms||{})[lead.type]; if(!id) return false;
    const body={input_1:lead.name||'',input_2:lead.biz||'',input_3:lead.phone||'',input_4:lead.email||'',input_5:lead.trade||'',input_6:lead.summary||'',input_7:location.href};
    try{
      const r=await fetch((CFG.rest||'/wp-json/')+'gf/v2/forms/'+id+'/submissions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
      const j=await r.json().catch(()=>({}));
      const ok=r.ok&&j.is_valid!==false;
      if(ok) (window.dataLayer=window.dataLayer||[]).push({event:'generate_lead',lead_type:lead.type,form_id:id});
      return ok;
    }catch(_){ return false; }
  }
  $('#bookForm').addEventListener('submit',async e=>{
    e.preventDefault();
    const m=$('#formMsg'); const miss=['fName','fBiz','fPhone'].filter(id=>!$('#'+id).value.trim());
    m.hidden=false;
    if(miss.length){ m.className='msg err'; m.textContent='Add your name, business and phone so we know who to call.'; $('#'+miss[0]).focus(); return; }
    const first=$('#fName').value.trim().split(' ')[0];
    m.className='msg ok'; m.textContent='Sending…';
    const ok=await saveLead({type:'Call back',name:$('#fName').value.trim(),biz:$('#fBiz').value.trim(),email:$('#fEmail').value.trim(),phone:$('#fPhone').value.trim(),trade:$('#fTrade').value});
    m.textContent = ok ? `Got it, ${first}. A strategist will call you shortly.` : `Thanks, ${first}. We couldn't send your request, so please call or text 931.535.5673.`;
    m.className = ok ? 'msg ok' : 'msg err';
  });
  /* ---------- chat widget (AI answers via sample, meetings saved as leads) ---------- */
  (()=>{
    const cw=$('#cw'), log=$('#cwLog'), inp=$('#cwIn'), send=$('#cwSend'), bar=$('#cwForm');
    if(!cw) return;
    const PHONE='931.535.5673', TEL='tel:+19315355673', SMS='sms:+19315355673';
    const sampleP=Promise.resolve(CFG.chatUrl?async(turns,{signal})=>{
      const r=await fetch(CFG.chatUrl,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({messages:turns,page:location.pathname}),signal});
      if(r.status===429){ const e=new Error('rate'); e.code='rate_limited'; throw e; }
      if(!r.ok){ const e=new Error('chat '+r.status); e.code='error'; throw e; }
      const j=await r.json(); return {text:j.text||''};
    }:null);
    let aiOff=false, busy=false, ctl=null, started=false, meetShown=false;
    const hist=[]; // {role:'user'|'assistant', content}
    
    const CANNED={
      price:['What does it cost?',`Your Website Engine is on us: $0. The Content Marketing Engine is the monthly marketing that covers 2 traditional SEO blogs and 2 AEO blogs a week, up to 5 Google Business Profile posts a week, up to 5 posts a week each on Instagram, TikTok and Facebook, review campaigns with up to 20 review responses a month, 1 updated image weekly, GBP call tracking, local directory citations and your tracking dashboard, plus hosting and upkeep. Month to month, with 60 days’ notice to cancel. Pricing depends on your market, so schedule your call for pricing. Want to see your free Website Engine build first? Tap Build My Website.`],
      proof:['How do you prove ROI?',`We connect your calls, forms, Google Ads and Analytics so every job is tied to the source that brought it in. Each month you get a Top Line Report showing what your marketing actually produced. For one sign company, “logo signs” brought in $10,900 of jobs on $189 of spend.`],
      fit:['Is my business a fit?',`We're built for service businesses doing $500K to $10M a year: HVAC, plumbing, roofing, electrical, sign and wrap shops, landscaping, rentals and more. What kind of work do you do, and what area do you cover?`]
    };

    const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
    const fmt=s=>esc(s.replace(/\*\*(.+?)\*\*/g,'$1').replace(/\[\[MEET\]\]/g,'').trim()).replace(/931\.535\.5673/g,`<a href="${TEL}">931.535.5673</a>`);
    const scroll=()=>{ log.scrollTop=log.scrollHeight; };
    function bubble(who,text){ const d=document.createElement('div'); d.className='cw-m '+who; if(text!=null) d.innerHTML=fmt(text); log.appendChild(d); scroll(); return d; }
    function typing(){ const d=bubble('bot'); d.innerHTML='<span class="cw-typing" aria-label="Typing"><i></i><i></i><i></i></span>'; return d; }
    function chips(){
      const c=document.createElement('div'); c.className='cw-chips';
      [['price'],['proof'],['fit']].forEach(([k])=>{ const b=document.createElement('button'); b.type='button'; b.textContent=CANNED[k][0]; b.onclick=()=>{ c.remove(); ask(k); }; c.appendChild(b); });
      const m=document.createElement('button'); m.type='button'; m.className='pk2'; m.textContent='Schedule a meeting'; m.onclick=()=>{ c.remove(); meeting(); }; c.appendChild(m);
      log.appendChild(c); scroll();
    }
    function start(){
      if(started) return; started=true;
      bubble('bot',`Hi! I'm the Impressions assistant. Ask me about our plans, how we track every dollar, or whether we're a fit for your business.`);
      chips();
    }
    function ask(k){
      const [q,a]=CANNED[k]; bubble('me',q); hist.push({role:'user',content:q});
      const t=typing(); setTimeout(()=>{ t.innerHTML=fmt(a); hist.push({role:'assistant',content:a}); scroll(); },550);
    }
    function turns(){
      let h=hist.slice(-14); while(h.length&&h[0].role!=='user') h=h.slice(1);
      return h;
    }
    async function reply(){
      const t=typing(); let sample=null;
      try{ sample=aiOff?null:await sampleP; }catch(_){ sample=null; }
      if(!sample){ t.innerHTML=fmt(`I can't answer live right now, but a strategist can. Call or text ${PHONE}, or schedule a meeting and we'll walk through it with you.`); hist.push({role:'assistant',content:'(offline)'}); meeting(); return; }
      ctl=new AbortController(); let got='';
      try{
        const r=await sample(turns(),{cache:false,signal:ctl.signal,modelTier:'quick',onText:({text})=>{ got=text; t.innerHTML=fmt(text)||t.innerHTML; scroll(); }});
        got=r.text||got;
      }catch(e){
        const code=e&&e.code;
        if(code==='cancelled'){ got=e.text||''; }
        else if(['not_granted','sampling_disabled','not_declared','capability_disabled','capability_removed'].includes(code)){ aiOff=true; got=''; t.innerHTML=fmt(`Live answers are off right now. Call or text ${PHONE}, or schedule a meeting below and a strategist will reach out.`); meeting(); }
        else if(code==='rate_limited'){ got=e.text||''; if(!got) t.innerHTML=fmt(`I'm getting a lot of questions right now. Give it a minute, or call or text ${PHONE}.`); }
        else { got=e&&e.text||''; if(!got) t.innerHTML=fmt(`Something went wrong on my end. You can try again, or call or text ${PHONE}.`); }
      }finally{ ctl=null; }
      if(got){ t.innerHTML=fmt(got); hist.push({role:'assistant',content:got.replace(/\[\[MEET\]\]/g,'').trim()}); if(/\[\[MEET\]\]/.test(got)) meeting(); }
      scroll();
    }
    async function submitText(text){
      text=text.trim(); if(!text||busy) return;
      if(!cw.classList.contains('open')) openC(true);
      busy=true; inp.value=''; grow();
      $$('.cw-chips').forEach(c=>c.remove());
      bubble('me',text); hist.push({role:'user',content:text});
      await reply();
      busy=false;
    }
    function meeting(){
      if(meetShown){ const f=log.querySelector('.cw-card'); if(f){ f.scrollIntoView({block:'nearest',behavior:'smooth'}); const i=f.querySelector('input'); i&&i.focus({preventScroll:true}); } return; }
      meetShown=true;
      const c=document.createElement('form'); c.className='cw-card'; c.noValidate=true;
      c.innerHTML=`<h4>Schedule a meeting</h4><p>A 30-minute strategy call. We'll look at where your jobs come from today and what we'd do first.</p>
        <div class="two"><label>Your name<input name="name" autocomplete="name" required></label><label>Business<input name="biz" autocomplete="organization" required></label></div>
        <div class="two"><label>Phone<input name="phone" type="tel" autocomplete="tel" inputmode="tel" required></label><label>Email<input name="email" type="email" autocomplete="email"></label></div>
        <div class="two"><label>Best day<select name="day"><option>Any weekday</option><option>Monday</option><option>Tuesday</option><option>Wednesday</option><option>Thursday</option><option>Friday</option></select></label><label>Best time<select name="time"><option>Morning</option><option>Midday</option><option>Afternoon</option></select></label></div>
        <p class="err" hidden></p>
        <button class="go" type="submit">Request my meeting</button>
        <div class="alt"><a href="${TEL}">Call now</a><a href="${SMS}">Text us</a></div>`;
      log.appendChild(c); scroll();
      setTimeout(()=>{ const i=c.querySelector('input'); i&&i.focus({preventScroll:true}); },60);
      c.addEventListener('submit',async e=>{
        e.preventDefault();
        const g=n=>c.elements[n].value.trim(), er=c.querySelector('.err'), b=c.querySelector('.go');
        const miss=['name','biz','phone'].filter(n=>!g(n));
        if(miss.length){ er.hidden=false; er.textContent='Add your name, business and phone so we know who to call.'; c.elements[miss[0]].focus(); return; }
        b.disabled=true; b.textContent='Sending…'; er.hidden=true;
        const recap=hist.filter(m=>m.content!=='(offline)').slice(-10).map(m=>(m.role==='user'?'Visitor: ':'Assistant: ')+m.content.slice(0,400)).join('\n');
        const ok=await saveLead({type:'Meeting request',name:g('name'),biz:g('biz'),phone:g('phone'),email:g('email'),trade:'',summary:`Preferred: ${g('day')}, ${g('time')}\nFrom: website chat${recap?'\n\n'+recap:''}`});
        const first=g('name').split(' ')[0];
        c.innerHTML=ok?`<h4>Got it, ${esc(first)}.</h4><p>A strategist will reach out ${g('day')==='Any weekday'?'within one business day':'for '+esc(g('day'))+' '+esc(g('time').toLowerCase())} to lock in a time. Want it sooner? Call or text <a href="${TEL}">${PHONE}</a>.</p>`
          :`<h4>Thanks, ${esc(first)}.</h4><p>We couldn't send your request, so please call or text <a href="${TEL}">${PHONE}</a> and we'll get you scheduled.</p><div class="alt"><a href="${TEL}">Call now</a><a href="${SMS}">Text us</a></div>`;
        scroll();
      });
    }
    function grow(){}
    inp.addEventListener('input',grow);
    const go=()=>{ if(!inp.value.trim()){ openC(); inp.focus({preventScroll:true}); return; } submitText(inp.value); };
    inp.addEventListener('keydown',e=>{ if(e.key==='Enter'&&!e.shiftKey){ e.preventDefault(); go(); } });
    bar.addEventListener('submit',e=>{ e.preventDefault(); go(); });
    $('#cwMeet').onclick=()=>{ start(); $$('.cw-chips').forEach(c=>c.remove()); meeting(); };

    function openC(){ start(); cw.classList.add('open'); cw.setAttribute('aria-hidden','false'); }
    function closeC(){ cw.classList.remove('open'); cw.setAttribute('aria-hidden','true'); if(ctl) ctl.abort(); }
    $('#cwClose').onclick=()=>{ closeC(); inp.focus({preventScroll:true}); };
    addEventListener('keydown',e=>{ if(e.key==='Escape'&&cw.classList.contains('open')){ closeC(); } });
    document.addEventListener('pointerdown',e=>{ if(cw.classList.contains('open')&&!e.target.closest('#cw,#cwForm')) closeC(); });
    /* typed-out placeholder, like a visitor is already asking */
    const ASKS=['How do you prove ROI?','What plan fits a roofer?','Can I start this month?','Can I rank in ChatGPT?','What is the Top Line Report?'];
    const IDLE='Ask Impressions…';
    let ai=0, ci=0, del=false, tick=null;
    const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
    function typeStep(){
      if(document.activeElement===inp||inp.value||cw.classList.contains('open')){ inp.placeholder=IDLE; tick=setTimeout(typeStep,900); return; }
      const w=ASKS[ai];
      if(!del){ ci++; inp.placeholder=w.slice(0,ci)+(ci<w.length?'|':''); if(ci>=w.length){ del=true; tick=setTimeout(typeStep,2200); return; } tick=setTimeout(typeStep,42+Math.random()*40); }
      else { ci-=2; if(ci<=0){ ci=0; del=false; ai=(ai+1)%ASKS.length; inp.placeholder=''; tick=setTimeout(typeStep,350); return; } inp.placeholder=w.slice(0,ci)+'|'; tick=setTimeout(typeStep,18); }
    }
    /* fade in together with "The last agency you'll hire." (1.15s after the intro lands) */
    let shown=false;
    const showBar=(d)=>{ if(shown) return; shown=true; setTimeout(()=>{ bar.classList.add('show'); if(!reduce) typeStep(); },d); };
    const intro=$('#intro');
    if(intro){
      if(intro.classList.contains('landed')) showBar(1150);
      else new MutationObserver((_,o)=>{ if(intro.classList.contains('landed')){ o.disconnect(); showBar(1150); } }).observe(intro,{attributes:true,attributeFilter:['class']});
      addEventListener('scroll',()=>{ if(scrollY>window.innerHeight*.5) showBar(0); },{passive:true});
      setTimeout(()=>showBar(0),32000);
    } else showBar(800);
    /* step aside while the booking or leads drawer is open */
    const dws=['#drawer'].map(q=>$(q)).filter(Boolean);
    const sync=()=>document.body.classList.toggle('cw-hide',dws.some(d=>d.classList.contains('open')));
    dws.forEach(d=>new MutationObserver(()=>{ sync(); if(document.body.classList.contains('cw-hide')) closeC(); }).observe(d,{attributes:true,attributeFilter:['class']}));
    $$('[data-chat]').forEach(el=>el.addEventListener('click',e=>{ e.preventDefault(); openC(); inp.focus({preventScroll:true}); }));
  })();
  (()=>{ if(!document.querySelector('#tradePick')) return;
  /* ---------- trades ---------- */
  const TRADES=[
    {k:'hvac',n:'HVAC',job:'$1,450–$7,200',lead:'furnace and AC jobs',rows:[
      ['c-ads','Search ad','“furnace repair near me”','Google Ads · $410 spent',9600],
      ['c-seo','SEO','Blog: What a new furnace costs','Google organic · 3 jobs',14200],
      ['c-local','Local','Post: Same-day AC repair','Business Profile · 4 jobs',6800],
      ['c-social','Social','TikTok: 3 signs your furnace is dying','41K views · 2 jobs',3900]]},
    {k:'plumbing',n:'Plumbing',job:'$350–$6,500',lead:'emergency calls and water heaters',rows:[
      ['c-ads','Search ad','“emergency plumber near me”','Google Ads · $240 spent',8400],
      ['c-seo','SEO','Blog: Water heater replacement cost','Google organic · 2 jobs',5200],
      ['c-local','Local','Post: 24/7 burst pipe repair','Business Profile · 3 jobs',3100],
      ['c-llm','AI search','ChatGPT: “best plumber in town”','AI answer → call',2400]]},
    {k:'roofing',n:'Roofing',job:'$8,000–$25,000',lead:'storm damage and roof replacements',rows:[
      ['c-social','Social','Video: Hail damage, what to check','TikTok · 2 inspections',18500],
      ['c-ads','Search ad','“roof replacement cost”','Google Ads · $620 spent',22000],
      ['c-local','Local','Post: Free storm inspection','Business Profile · 1 job',9400],
      ['c-llm','AI search','ChatGPT: “best roofer near me”','AI answer → call',11000]]},
    {k:'electrical',n:'Electrical',job:'$400–$4,500',lead:'panel upgrades and EV chargers',rows:[
      ['c-seo','SEO','Blog: Panel upgrade cost','Google organic · 2 jobs',6400],
      ['c-ads','Search ad','“electrician near me”','Google Ads · $280 spent',4800],
      ['c-local','Local','Post: EV charger installs','Business Profile · 2 jobs',2600],
      ['c-social','Social','Reel: Signs your wiring is unsafe','Instagram · 1 job',1900]]},
    {k:'signs',n:'Signs & Graphics',job:'$1,000–$10,000',lead:'business signs and fleet graphics',real:true,rows:[
      ['c-ads','Search ad','“logo signs”','Google Ads · $189 spent',10900],
      ['c-seo','SEO','Blog: Custom signs in their city','Google organic · 1 job',7000],
      ['c-local','Local','Google Business Profile','#1 call source · 79 calls',7000],
      ['c-llm','AI search','Homepage via Bing','The index ChatGPT reads',2000]]},
    {k:'landscaping',n:'Landscaping',job:'$150–$18,000',lead:'patios and lawn care contracts',rows:[
      ['c-ads','Search ad','“patio installation near me”','Google Ads · $350 spent',16000],
      ['c-social','Social','Reel: Backyard before & after','Instagram · 2 jobs',8200],
      ['c-local','Local','Post: Spring cleanup openings','Business Profile · 5 jobs',3400],
      ['c-seo','SEO','Blog: Pavers vs. concrete','Google organic · 1 job',2100]]},
    {k:'rentals',n:'Party & Equipment Rentals',job:'$300–$5,000',lead:'event bookings',rows:[
      ['c-local','Local','Post: Tent rentals for fall weddings','Business Profile · 6 bookings',9800],
      ['c-ads','Search ad','“bounce house rental near me”','Google Ads · $190 spent',4200],
      ['c-social','Social','TikTok: Backyard party setup','Short video · 4 bookings',3600],
      ['c-llm','AI search','ChatGPT: “party rentals near me”','AI answer → booking',1500]]},
  ];
  let tradeK='hvac';
  function renderTrades(){
    $('#tradePick').innerHTML=TRADES.map(t=>`<button type="button" role="tab" data-k="${t.k}" aria-selected="${t.k===tradeK}">${t.n}</button>`).join('');
    $$('#tradePick button').forEach(b=>b.onclick=()=>{tradeK=b.dataset.k;renderTrades();});
    const t=TRADES.find(x=>x.k===tradeK), total=t.rows.reduce((s,r)=>s+r[4],0);
    $('#tradeView').innerHTML=`
      <div class="trade-top">
        <div class="trade-hero">
          <span class="eyebrow" style="color:#FF7AB6">${t.n}</span>
          <h3>Know which keyword, post and video brings in your ${t.lead}.</h3>
          <span class="tot num">${fmt(total)}</span>
          <p>${t.real?'Traced to four sources in one quarter for a real client.':'Example month, traced to just four sources.'}</p>
        </div>
        <div class="trade-stats">
          <div class="tstat"><b>${t.job}</b><span>typical job value we track</span></div>
          <div class="tstat"><b>4 content channels</b><span>SEO, AI search, local, social, search ads, social ads</span></div>
          <div class="tstat"><b>Month 7+</b><span>ads unlock, aimed at what your baseline proved</span></div>
        </div>
      </div>
      <div class="src-grid">${t.rows.map(r=>`<div class="src"><span class="chip ${r[0]}">${r[1]}</span><span class="w"><b>${r[2]}</b><span>${r[3]}</span></span><span class="val num">${fmt(r[4])}</span></div>`).join('')}</div>
      <div class="trade-foot"><p>${t.real?'<span class="real">Real client</span> Numbers from a real sign company client, shared anonymously.':'Example numbers that show what we track for this trade. Your results depend on your market and budget.'}</p><a class="btn btn-pink" href="/build-my-website/">Build My Website →</a></div>`;
  }
  renderTrades();
  })();
  (()=>{ if(!document.querySelector('#qBody')) return;
  /* ---------- Money Leak audit (owner's own numbers x cited rates) ---------- */
  const TR={
    'HVAC':{job:2400,kw:'furnace repair near me',blog:'What a new furnace costs',video:'3 signs your furnace is dying',ai:'best HVAC company near me',gbp:'Same-day AC repair'},
    'Plumbing':{job:900,kw:'emergency plumber near me',blog:'Water heater replacement cost',video:'What to do when a pipe bursts',ai:'best plumber near me',gbp:'24/7 burst pipe repair'},
    'Roofing':{job:11000,kw:'roof replacement cost',blog:'Roof replacement cost in your area',video:'Hail damage: what to check',ai:'best roofer near me',gbp:'Free storm inspection'},
    'Electrical':{job:1300,kw:'electrician near me',blog:'Panel upgrade cost',video:'Signs your wiring is unsafe',ai:'best electrician near me',gbp:'EV charger installs'},
    'Signs & Graphics':{job:2500,kw:'custom business signs',blog:'Custom sign costs for small business',video:'Storefront sign before & after',ai:'best sign company near me',gbp:'Fleet graphics this week'},
    'Landscaping':{job:3000,kw:'patio installation near me',blog:'Pavers vs. concrete patios',video:'Backyard before & after',ai:'best landscaper near me',gbp:'Spring cleanup openings'},
    'Rentals':{job:800,kw:'party rentals near me',blog:'How much tent rental costs',video:'Backyard party setup',ai:'best party rentals near me',gbp:'Weekend availability'},
    'Other service':{job:1500,kw:'[your service] near me',blog:'What [your service] costs',video:'Behind the scenes on a job',ai:'best [your service] near me',gbp:'This week’s openings'},
  };
  const CHANS=[
    {k:'seo',n:'Website & blog',full:'Showing up on Google (website & blog)'},
    {k:'llm',n:'ChatGPT & AI',full:'Showing up when people ask ChatGPT'},
    {k:'local',n:'Google Maps',full:'Google Maps listing & posts'},
    {k:'social',n:'Social posts',full:'Facebook, Instagram & TikTok posts'},
    {k:'ads',n:'Google ads',full:'Paid Google ads'},
    {k:'sads',n:'Facebook ads',full:'Paid Facebook & Instagram ads'},
  ];
  // Rates we use. Each one is shown to the owner with where it came from.
  const RATE={
    missLo:.15, missHi:.28,     // share of calls that go unanswered. Industry research 2026 (225,000+ businesses): 28%. Second industry study 2024: 27%.
    goodShare:.30,              // share of calls that are real buyers. Our 303 client: 30% of scored calls were thumbs-up.
    callback:.5,                // we only count half of missed good calls as winnable back.
    wasteLo:.10, wasteHi:.20,   // share of ad money going to things that bring no jobs. Our 303 client: $15 of $75/day (20%) went to a campaign that brought $50 of work.
    chanLo:1/3, chanHi:1,       // extra real leads per month from each channel you're not on: 1 every 3 months (low) to 1 a month (high).
  };
  const Q=[
    {id:'trade',q:'What kind of work do you do?',two:true,o:Object.keys(TR)},
    {id:'job',q:'What is a normal job worth to you?',slider:true},
    {id:'close',q:'Out of 10 real leads, how many turn into paying jobs?',two:true,o:[['2 of 10',.2],['3 of 10',.3],['4 of 10',.4],['5 of 10',.5],['6 of 10',.6],['7 or more',.7]]},
    {id:'calls',q:'About how many calls and website forms do you get a month?',two:true,o:[['About 10',10],['About 25',25],['About 50',50],['About 75',75],['About 100',100],['150 or more',150]]},
    {id:'spend',q:'About how much do you spend on marketing a month?',two:true,o:[['Nothing',0],['About $500',500],['About $1,000',1000],['About $2,500',2500],['About $5,000',5000],['$7,500 or more',7500]]},
    {id:'who',q:'Who runs your marketing today?',o:[['Another agency','agency'],['A freelancer','freelancer'],['I do it myself','self'],['Nobody right now','none']]},
    {id:'chans',q:'Which of these are you doing right now?',multi:true,o:CHANS.map(c=>[c.full,c.k])},
    {id:'know',q:'Do you know which calls turn into paying jobs?',o:[['Yes, every one',0],['Some of them',.5],['Not really',1]]},
    {id:'source',q:'Can you tell which ad, post or page made each call happen?',o:[['Yes',0],['For some of them',.5],['No',1]]},
  ];
  let qi=0; const ans={};
  const qWrap=()=>$('.audit-wrap');
  const r100=n=>Math.round(n/100)*100;
  const k=n=>n>=1000?'$'+(Math.round(n/100)/10).toLocaleString('en-US')+'K':fmt(n);
  const tl=()=>ans.trade.label==='HVAC'?'HVAC':ans.trade.label.toLowerCase();

  function renderQ(){
    qWrap().classList.remove('done');
    $('#qProg').style.width=(qi/Q.length*100)+'%';
    if(qi>=Q.length) return renderResult();
    const s=Q[qi];
    const label=o=>Array.isArray(o)?o[0]:o, val=o=>Array.isArray(o)?o[1]:o;
    let body;
    if(s.slider){
      const def=ans.job?ans.job.val:TR[ans.trade.label].job;
      body=`<div class="jobq"><output id="jobOut2" class="num">${fmt(def)}</output>
        <input type="range" id="jobIn" min="200" max="30000" step="100" value="${def}" aria-label="Average job value">
        <p class="qhint">We started you at a typical ${tl()} job. Slide it to match yours.</p></div>`;
    } else {
      const sel=i=> s.multi ? (ans.chans||[]).includes(val(s.o[i])) : (ans[s.id]&&ans[s.id].i===i);
      body=`${s.multi?'<p class="qhint">Tap all that apply. Skip if none.</p>':''}
      <div class="opts ${s.two||s.multi?'two-col':''}">${s.o.map((o,i)=>`<button type="button" class="opt ${s.multi?'chk':''}" data-i="${i}" aria-pressed="${!!sel(i)}">${label(o)}</button>`).join('')}</div>`;
    }
    $('#qBody').innerHTML=`<div class="qstep"><span class="qn">Question ${qi+1} of ${Q.length}</span><h3>${s.q}</h3>${body}
      <div class="qnav">${qi?'<button type="button" class="back" id="qBack">← Back</button>':'<span></span>'}${s.multi||s.slider?'<button type="button" class="btn btn-navy" id="qNext">Next →</button>':''}</div></div>`;
    if(s.slider){
      const inp=$('#jobIn'); const upd=()=>{$('#jobOut2').textContent=fmt(+inp.value);};
      inp.addEventListener('input',upd);
      $('#qNext').onclick=()=>{ans.job={label:fmt(+inp.value),val:+inp.value};qi++;renderQ();};
    }
    $$('#qBody .opt').forEach(b=>b.onclick=()=>{
      const o=s.o[+b.dataset.i];
      if(s.multi){ ans.chans=ans.chans||[]; const v=val(o), on=ans.chans.includes(v); ans.chans=on?ans.chans.filter(x=>x!==v):[...ans.chans,v]; b.setAttribute('aria-pressed',!on); return; }
      if(s.id==='trade' && ans.trade && ans.trade.label!==label(o)) delete ans.job;
      ans[s.id]={i:+b.dataset.i,label:label(o),val:val(o)}; b.setAttribute('aria-pressed','true');
      setTimeout(()=>{qi++;renderQ();},180);
    });
    if(s.multi){ ans.chans=ans.chans||[]; $('#qNext').onclick=()=>{qi++;renderQ();}; }
    if(qi) $('#qBack').onclick=()=>{qi--;renderQ();};
  }

  function model(){
    const t=TR[ans.trade.label], J=ans.job.val, close=ans.close.val, C=ans.calls.val, spend=ans.spend.val;
    const used=ans.chans||[], missing=CHANS.filter(c=>!used.includes(c.k));
    const src=ans.source.val, know=ans.know.val;
    // 1. Ad money that brings no jobs (scaled down if they already track sources)
    const trackF=src===0?.25:src===.5?.6:1;
    const wLo=spend*RATE.wasteLo*trackF*12, wHi=spend*RATE.wasteHi*trackF*12;
    // 2. Missed calls from real buyers nobody calls back
    const goodMissLo=C*RATE.missLo*RATE.goodShare, goodMissHi=C*RATE.missHi*RATE.goodShare;
    const mLo=goodMissLo*RATE.callback*close*J*12, mHi=goodMissHi*RATE.callback*close*J*12;
    // 3. Channels you're not on
    const cLo=missing.length*RATE.chanLo*close*J*12, cHi=missing.length*RATE.chanHi*close*J*12;
    const lo=wLo+mLo+cLo, hi=wHi+mHi+cHi;
    const score=Math.round(40*(used.length/6)+30*(1-src)+30*(1-know));
    const letter=score>=85?'A':score>=70?'B':score>=55?'C':score>=40?'D':'F';
    const grades=CHANS.map(c=>{
      const on=used.includes(c.k);
      let g,why,cls;
      if(!on){g='F';cls='gF';why='You’re not doing this yet.';}
      else if(src===1){g='C';cls='gC';why='You’re doing it, but can’t see which jobs it brings.';}
      else if(src===.5){g='B';cls='gB';why='You can see some of the jobs it brings.';}
      else {g='A';cls='gA';why='You can see the jobs it brings. Nice.';}
      const fix={seo:`Write “${t.blog}” and see every call it brings.`,llm:`Get named when people ask ChatGPT “${t.ai}”.`,local:`Up to 5 Google Business Profile posts a week, like “${t.gbp}”.`,social:`Up to 5 posts a week on Instagram, TikTok and Facebook, like “${t.video}”, tied to the jobs they bring.`,ads:`Put money on “${t.kw}” and stop paying for searches that never buy.`,sads:`Show ads to people who already visited, and count jobs, not likes.`}[c.k];
      const $lo=on?0:RATE.chanLo*close*J*12, $hi=on?0:RATE.chanHi*close*J*12;
      return {...c,on,g,cls,why,fix,$lo,$hi};
    });
    return {t,J,close,C,spend,used,missing,src,know,wLo,wHi,mLo,mHi,cLo,cHi,lo,hi,score,letter,grades,goodMissLo,goodMissHi,trackF};
  }

  function renderResult(){ if(!window.__lkUnlocked) return renderGate(); return renderResultReal(); }
  function renderGate(){
    qWrap().classList.add('done'); $('#qProg').style.width='100%';
    $('#qBody').innerHTML=`<div class="ar"><span class="qn">Your money leak audit is ready</span><h3 style="margin:8px 0 6px">Where should we send your results?</h3><p class="lk-p" style="color:var(--muted)">See your full audit now, and a strategist will reach out the same business day to walk you through it.</p>
      <form id="gateForm" novalidate class="ar-form" style="margin-top:16px">
        <div class="two"><div class="field"><label for="gName">Name</label><input id="gName" autocomplete="name"></div><div class="field"><label for="gBiz">Business</label><input id="gBiz" autocomplete="organization"></div></div>
        <div class="two"><div class="field"><label for="gPhone">Phone</label><input id="gPhone" type="tel" autocomplete="tel"></div><div class="field"><label for="gEmail">Email</label><input id="gEmail" type="email" autocomplete="email"></div></div>
        <button class="btn btn-pink" type="submit">Show My Results →</button>
        <div class="msg" id="gMsg" hidden></div>
      </form></div>`;
    const f=$('#gateForm'); const first=$('#gName'); if(first) first.focus({preventScroll:true});
    f.addEventListener('submit',async e=>{
      e.preventDefault(); const msg=$('#gMsg'); msg.hidden=false;
      const g={name:$('#gName').value.trim(),biz:$('#gBiz').value.trim(),phone:$('#gPhone').value.trim(),email:$('#gEmail').value.trim()};
      const miss=['gName','gBiz','gPhone','gEmail'].filter(id=>!$('#'+id).value.trim());
      if(miss.length){ msg.className='msg err'; msg.textContent='Add your name, business, phone and email to see your results.'; $('#'+miss[0]).focus(); return; }
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(g.email)){ msg.className='msg err'; msg.textContent='That email doesn’t look right. Check it and try again.'; $('#gEmail').focus(); return; }
      msg.className='msg ok'; msg.textContent='Loading your results…';
      let summary=''; try{ summary=Object.entries(ans).map(([k,v])=>k+': '+(v&&v.label!==undefined?v.label:(Array.isArray(v)?v.map(x=>x&&x.label||x).join('/'):v))).join(' · '); }catch(_){}
      try{ await saveLead({type:'Money leak audit',name:g.name,phone:g.phone,biz:g.biz,email:g.email,trade:(ans.trade&&ans.trade.label)||'',summary:'Unlocked audit results · '+summary}); }catch(_){}
      window.__lkUnlocked=true; renderResultReal();
      try{ ['aName','aPhone','aBiz'].forEach((id,i)=>{ const el=$('#'+id); if(el) el.value=[g.name,g.phone,g.biz][i]; });
        const ar=$('#qBody .ar'); if(ar){ const d=document.createElement('div'); d.className='cta-band'; d.style.marginTop='28px'; d.innerHTML='<div><h2>Plug these leaks with a new website, on us.</h2><p>We build it free. A strategist reaches out the same business day.</p></div><div class="ctas"><a class="btn btn-pink" href="/build-my-website/">Build My Website →</a></div>'; ar.appendChild(d); } }catch(_){}
    });
  }
  function renderResultReal(){
    const m=model();
    qWrap().classList.add('done');
    $('#qProg').style.width='100%';
    const closeTxt=Math.round(m.close*10)+' out of 10';
    const mid=(lo,hi)=>r100((lo+hi)/2);
    const now=m.C*RATE.goodShare*m.close*m.J*12;            // what marketing brings in today (estimate)
    const total=mid(m.lo,m.hi);
    const pct=Math.max(1,Math.round(total/(now+total)*100));
    const big=n=>'$'+r100(n).toLocaleString('en-US');
    const card=(icon,title,lo,hi,line,math,src)=>`<div class="lk">
        <span class="lk-ico">${icon}</span>
        <div class="lk-b"><b class="lk-t">${title}</b>
          <span class="lk-v num">${hi>0?'About '+big((lo+hi)/2)+' a year':'$0'}</span>
          ${hi>0?`<span class="lk-r num">Range: ${k(r100(lo))} to ${k(r100(hi))}</span>`:''}
          <p class="lk-p">${line}</p>
          ${math?`<details class="lk-m"><summary>Show me the math</summary><p>${math}</p><small>${src}</small></details>`:''}
        </div></div>`;
    const ic={
      waste:'<svg viewBox="0 0 24 24"><path d="M12 2v20M17 6.5c0-1.9-2.2-3-5-3s-5 1.1-5 3 2 2.7 5 3.3 5 1.4 5 3.4-2.2 3.3-5 3.3-5-1.2-5-3.2"/></svg>',
      call:'<svg viewBox="0 0 24 24"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/></svg>',
      map:'<svg viewBox="0 0 24 24"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0112 2.5a7 7 0 017 7C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>'
    };
    const fixes=[];
    if(m.src>0||m.know>0) fixes.push('Track every call with Impressions Submission Tech, so you see which ad, post or page brought it in.');
    if(m.mHi>0) fixes.push('Get a list of real buyers you missed, so you can call them back the same day.');
    if(m.missing.length) fixes.push('Start showing up on '+m.missing.slice(0,3).map(c=>c.n).join(', ')+'.');
    if(m.spend>0) fixes.push('Stop paying for searches and phone numbers that never bring a job.');
    $('#qBody').innerHTML=`<div class="ar">
      <div class="ar-hero">
        <div>
          <span class="qn">Your money leak audit · ${ans.trade.label}</span>
          <h3 class="ar-h">You’re missing about <em class="num">${pct}%</em> of the money your marketing could bring in.</h3>
          <p class="ar-who">That’s about <b class="num">${big(total)} a year</b>. <span class="lk-r num" style="color:#9A9AA3">(Range: ${k(r100(m.lo))} to ${k(r100(m.hi))})</span></p>
        </div>
        <span class="ring big" style="--p:${pct}"><b class="num" style="font-size:36px">${pct}%</b><small>missed</small></span>
      </div>

      <div class="ar-sec"><span class="ar-k">Where the money is going</span>
        <div class="lks">
          ${card(ic.call,'Missed buyers',m.mLo,m.mHi,'Real buyers who called you and never got a call back.',
            `You get about ${m.C} calls a month. Up to 28% of calls go unanswered (we use 15% to 28%). About 3 in 10 calls are real buyers. We only count half of those as winnable, and you close ${closeTxt}, at ${fmt(m.J)} a job.`,
            'Sources: industry research across 225,000+ businesses (2026): 28% of calls go unanswered. A second industry study (2024): 27% of home service calls. Impressions Submission Tech client data: 3 in 10 calls were real buyers.')}
          ${card(ic.map,'Places you don’t show up',m.cLo,m.cHi,
            m.missing.length?`You’re not on ${m.missing.length} of the 6 places people look for ${/^[aeiouh]/i.test(tl())&&tl()!=='landscaping'?'an':'a'} ${tl()} company.`:'You’re on all 6 places people look. Nice.',
            m.missing.length?`You’re missing: ${m.missing.map(c=>c.n).join(', ')}. We count just 1 extra real lead from each one, every 3 months (low) to every month (high). You close ${closeTxt}, at ${fmt(m.J)} a job.`:'',
            'Source: industry consumer survey (2026). 45% of people asked an AI tool like ChatGPT to recommend a local business last year.')}
          ${card(ic.waste,'Wasted ad money',m.wLo,m.wHi,
            m.spend?'Money spent on ads that never bring a paying job.':'You don’t spend on ads right now, so nothing is wasted here.',
            m.spend?`You spend about ${fmt(m.spend)} a month. We usually find 10% to 20% of ad money going to searches and phone numbers that never bring a job.`:'',
            'Our own client: $15 of every $75 a day went to one ad campaign that brought in just $50 of work.')}
        </div>
      </div>

      ${fixes.length?`<div class="ar-sec"><span class="ar-k">What Impressions fixes first</span>
        <ol class="fx">${fixes.slice(0,3).map(f=>`<li>${f}</li>`).join('')}</ol></div>`:''}

      <form id="auditForm" novalidate class="ar-form">
        <div><b>Want us to walk you through it?</b><span>A 30-minute strategy call with a real person. Your first 6 months build the baseline that plugs these leaks. Month to month. No contract.</span></div>
        <div class="two"><div class="field"><label for="aName">Name</label><input id="aName" autocomplete="name"></div><div class="field"><label for="aPhone">Phone</label><input id="aPhone" type="tel" autocomplete="tel"></div></div>
        <div class="field"><label for="aBiz">Business</label><input id="aBiz" autocomplete="organization"></div>
        <button class="btn btn-pink" type="submit">Send Me My Full Audit →</button>
        <div class="msg" id="aMsg" hidden></div>
      </form>

      <p class="est">These are estimates from your answers. The “missed” percent compares the money above to what your calls bring in today (${m.C} calls × 3 in 10 real buyers × ${closeTxt} closed × ${fmt(m.J)}). After you sign up, we replace every estimate with your real numbers.</p>
      <button type="button" class="back" id="qRestart">↺ Start Over</button>
    </div>`;
    $('#qRestart').onclick=()=>{qi=0;for(const x in ans)delete ans[x];renderQ();scrollTo({top:0});};
    const top=$('#quiz').getBoundingClientRect().top+scrollY-90; scrollTo({top,behavior:reduce?'auto':'smooth'});
    $('#auditForm').addEventListener('submit',async e=>{
      e.preventDefault(); const msg=$('#aMsg'); msg.hidden=false;
      const miss=['aName','aPhone'].filter(id=>!$('#'+id).value.trim());
      if(miss.length){msg.className='msg err';msg.textContent='Add your name and phone so we can call you.';$('#'+miss[0]).focus();return;}
      msg.className='msg ok'; msg.textContent='Sending…';
      const ok=await saveLead({type:'Money leak audit',name:$('#aName').value.trim(),phone:$('#aPhone').value.trim(),biz:$('#aBiz').value.trim(),trade:ans.trade.label,
        summary:`Missing ${pct}% · about ${big(total)}/yr (${k(r100(m.lo))}–${k(r100(m.hi))}) · job ${fmt(m.J)} · closes ${closeTxt} · ${m.C} calls/mo · spend ${ans.spend.label} · runs it: ${ans.who.label} · on: ${m.used.length?m.used.join(', '):'none'} · knows paying calls: ${ans.know.label} · source tracking: ${ans.source.label}`});
      msg.className=ok?'msg ok':'msg err';
      msg.textContent=ok?'Got it. Someone from our team will text you within one business day.':'We couldn’t send that. Call or Text 931.535.5673.';
    });
  }
  renderQ();
  })();
  (()=>{ if(!document.querySelector('#attrFilters')) return;
  /* ---------- Phase 2 demo: content -> revenue ---------- */
  const CH={seo:['c-seo','SEO'],local:['c-local','Local'],llm:['c-llm','AI search'],social:['c-social','Social'],ads:['c-ads','Search ad'],sads:['c-social','Social ad']};
  const items=[
    {ch:'seo',title:'Blog: What a furnace replacement costs',kind:'Blog post · published Sep 4',f:[1240,96,9,5,3],value:14200,spend:0,lead:['Call · Oct 3 · 6 min · thumbs-up','“I read your article on furnace costs. Can you quote a replacement this week?”','Furnace replacement · est. $7,200'],v:['v-up','Double down','Write two more cost guides aimed at the towns you want more jobs in.']},
    {ch:'ads',title:'Keyword: “furnace repair near me”',kind:'Google search ad · always on',f:[3100,214,22,11,6],value:9600,spend:410,lead:['Call · Oct 7 · 4 min · thumbs-up','“No heat since last night. How soon can someone come out?”','Emergency repair · est. $1,450'],v:['v-up','Move budget here','$23.41 back per $1. Shift $5/day from the tune-up campaign.']},
    {ch:'local',title:'Business Profile post: Same-day AC repair',kind:'Google Business Profile · Sep 18',f:[2050,140,14,7,4],value:6800,spend:0,lead:['Form · Sep 21 · thumbs-up','“Saw your post. Can you service two rooftop units at our office?”','Commercial service · est. $3,100'],v:['v-keep','Keep weekly','Real job photos beat stock photos 3 to 1 on this profile.']},
    {ch:'llm',title:'AI answer: “best HVAC company near me”',kind:'ChatGPT / Bing citation · tracked prompt',f:[0,58,6,4,2],value:4500,spend:0,lead:['Call · Oct 1 · 9 min · thumbs-up','“ChatGPT said you’re the best rated around here.”','Heat pump install · est. $3,800'],v:['v-up','Expand','Add FAQ schema to the heat-pump page and track 10 more prompts.']},
    {ch:'social',title:'TikTok: 3 signs your furnace is dying',kind:'Short video · 41K views',f:[41000,380,7,3,2],value:3900,spend:0,lead:['Form · Sep 29 · thumbs-up','“My furnace does the clicking thing from your video.”','Repair + tune-up · est. $650'],v:['v-keep','Make a series','Hook-first “3 signs” videos drive form fills. Film 4 more.']},
    {ch:'sads',title:'Meta ad: $89 fall tune-up',kind:'Facebook & Instagram ad · Sep 10–30',f:[18400,260,12,3,2],value:1200,spend:300,lead:['Form · Sep 15 · thumbs-up','“Book me for the $89 tune-up.”','Tune-up · est. $89 (upsell $1,100)'],v:['v-fix','Rework','$4 back per $1, mostly low-value tune-ups. Retarget past blog readers instead.']},
    {ch:'seo',title:'Blog: Heat pump vs. furnace',kind:'Blog post · published Aug 22',f:[620,31,2,0,0],value:0,spend:0,lead:['No good leads yet','2 calls, both price shoppers outside the service area.','—'],v:['v-fix','Rework','Add local pricing and a quote button, or retire the post.']},
  ];
  const stepN=['Seen','Visits','Calls & forms','Good leads','Jobs won'];
  let chF='all', sel=0;
  const fe=$('#attrFilters');
  [['all','All'],['seo','SEO'],['llm','AI Search'],['local','Local'],['social','Social'],['ads','Search Ads'],['sads','Social Ads']].forEach(([k,l])=>{
    const b=document.createElement('button'); b.type='button'; b.textContent=l; b.dataset.k=k; b.setAttribute('aria-pressed',k==='all');
    b.onclick=()=>{ chF=k; [...fe.children].forEach(x=>x.setAttribute('aria-pressed',x.dataset.k===k)); renderList(); };
    fe.appendChild(b);
  });
  function renderList(){
    const v=items.map((it,i)=>({...it,i})).filter(it=>chF==='all'||it.ch===chF).sort((a,b)=>b.value-a.value);
    if(!v.some(x=>x.i===sel)&&v.length) sel=v[0].i;
    $('#attrSum').textContent=fmt(v.reduce((s,x)=>s+x.value,0));
    $('#clist').innerHTML=v.map(it=>{const[c,l]=CH[it.ch];return `<button class="ci" type="button" data-i="${it.i}" aria-pressed="${it.i===sel}"><span class="chip ${c}">${l}</span><span class="w"><b>${it.title}</b><span>${it.kind}</span></span><span class="val num ${it.value?'':'zero'}">${fmt(it.value)}<small>${it.f[4]} job${it.f[4]===1?'':'s'}</small></span></button>`}).join('');
    $$('.ci').forEach(b=>b.onclick=()=>{sel=+b.dataset.i;renderList();});
    renderDetail();
  }
  function renderDetail(){
    const it=items[sel],[c,l]=CH[it.ch],max=Math.max(...it.f);
    const rows=it.f.map((n,k)=>{const w=n?Math.max(4,Math.log10(n+1)/Math.log10(max+1)*100):0;return `<div class="fstep"><span>${stepN[k]}</span><span class="tr"><i style="width:${w}%"></i></span><b class="num">${n?n.toLocaleString('en-US'):(k===0?'—':'0')}</b></div>`}).join('');
    const roi=it.spend?`<div class="roi"><span>Spent ${fmt(it.spend)}</span><span>Back per $1 <b class="num">$${(it.value/it.spend).toFixed(2)}</b></span></div>`:`<div class="roi"><span>No ad spend, all organic</span><span>Value <b class="num">${fmt(it.value)}</b></span></div>`;
    $('#detail').innerHTML=`<div style="display:grid;gap:8px"><span class="chip ${c}" style="justify-self:start">${l}</span><h3>${it.title}</h3><span style="color:var(--muted);font-size:14px">${it.kind}</span></div><div class="funnel" aria-label="Journey from seen to jobs won, log scale">${rows}</div>${roi}<div class="lead"><span class="k">The lead it produced</span><span>${it.lead[0]}</span><i>${it.lead[1]}</i><span style="color:var(--muted)">${it.lead[2]}</span></div><div class="verdict ${it.v[0]}"><b>${it.v[1]}</b><span>${it.v[2]}</span></div>`;
  }
  renderList();
  })();
  (()=>{ if(!document.querySelector('#posts')) return;
  /* ---------- Phase 1 demo: content portal ---------- */
  const posts=[
    ['GBP','#E3127A','Same-day AC repair, 7 days a week','Business Profile · Mon Oct 12, 9:00a','ok'],
    ['BLOG','#3A5BD9','What a furnace replacement costs','Blog · Tue Oct 13, 7:00a','ok'],
    ['TT','#B86A00','3 signs your furnace is dying','TikTok + Reels · Wed Oct 14, 6:30p','pend'],
    ['IG','#B86A00','Meet the crew: Marcus, 14 years on the truck','Instagram + Facebook · Thu Oct 15, 12:00p','pend'],
    ['GBP','#E3127A','Fall tune-up checklist for homeowners','Business Profile · Fri Oct 16, 9:00a','chg'],
    ['BLOG','#3A5BD9','Heat pump rebates in your state for 2027','Blog · Mon Oct 19, 7:00a','pend'],
  ];
  const stL={ok:['st-ok','Approved'],pend:['st-pend','Pending'],chg:['st-chg','Changes requested']};
  let pF='all';
  function renderPortal(){
    const c={all:posts.length,pend:posts.filter(p=>p[4]==='pend').length,ok:posts.filter(p=>p[4]==='ok').length,chg:posts.filter(p=>p[4]==='chg').length};
    $('#psTotal').textContent=c.all;$('#psOk').textContent=c.ok;$('#psPend').textContent=c.pend+c.chg;
    $('#pFilters').innerHTML=[['all','All'],['pend','Needs Approval'],['chg','Changes'],['ok','Approved']].map(([k,l])=>`<button type="button" data-k="${k}" aria-pressed="${k===pF}">${l}<span class="count">${c[k]}</span></button>`).join('');
    $$('#pFilters button').forEach(b=>b.onclick=()=>{pF=b.dataset.k;renderPortal();});
    const rows=posts.map((p,i)=>({p,i})).filter(({p})=>pF==='all'||p[4]===pF);
    $('#posts').innerHTML=rows.length?rows.map(({p,i})=>{const[sc,sl]=stL[p[4]];return `<div class="post"><span class="thumb" style="background:${p[1]}">${p[0]}</span><span class="ti"><b>${p[2]}</b><span>${p[3]}</span></span><span class="st ${sc}">${sl}</span><button type="button" data-i="${i}" ${p[4]==='ok'?'disabled':''}>${p[4]==='ok'?'Scheduled':'Approve'}</button></div>`}).join(''):`<p style="color:var(--muted);padding:18px 4px">All caught up. Nothing left in this view.</p>`;
    $$('#posts button[data-i]').forEach(b=>b.onclick=()=>{posts[+b.dataset.i][4]='ok';renderPortal();});
  }
  renderPortal();
  })();
  (()=>{ if(!document.querySelector('#jobVal')) return;
  /* ---------- calculator ---------- */
  let plan=550; const names={350:'Starter',550:'Growth',850:'Scale'};
  function calc(){
    const job=+$('#jobVal').value; $('#jobOut').textContent=fmt(job);
    const yr=Math.ceil(plan*12/job);
    $('#calcBig').textContent=`${yr} ${yr===1?'job':'jobs'} a year`;
    $('#calcText').textContent=`That covers ${names[plan]} for 12 months (${fmt(plan*12)}). Every job after that goes straight to your top line.`;
  }
  $('#jobVal').addEventListener('input',calc);
  $$('#planSeg button').forEach(b=>b.onclick=()=>{plan=+b.dataset.p;$$('#planSeg button').forEach(x=>x.setAttribute('aria-pressed',x===b));calc();});
  calc();

  })();
  (()=>{ if(!document.querySelector('#stage')) return;
  /* ---------- stage scroll: logo fades, headline rises ---------- */
  const stageEl=$('#stage'), stagePin=$('#stagePin');
  function setNavH(){ document.documentElement.style.setProperty('--navh','0px'); }
  setNavH(); addEventListener('resize',setNavH);
  let stTick=false;
  const shEls=[...document.querySelectorAll('#stage .sh-i')].map(el=>{ const [a,b]=el.dataset.sh.split(',').map(Number); return {el,a,b}; });
  const clamp01=x=>Math.min(1,Math.max(0,x));
  const sstep=(a,b,x)=>{ const t=clamp01((x-a)/(b-a)); return t*t*(3-2*t); };
  let stTgt=0, stCur=0, stRaf=0;
  function stageApply(p){
    const pin=stagePin, mark=$('#intro .intro-mark'), anchor=$('#stageAnchor');
    if(p>0.01 && window.introLand) window.introLand();
    const landed=$('#intro').classList.contains('landed');
    // words only ever show after the logo has landed and started moving up; before that CSS keeps them hidden
    const fade=(el,a,b,dy,blur)=>{ if(!el) return; const k=sstep(a,b,p);
      if(!landed||k===0){ el.style.opacity=''; el.style.transform=''; el.style.filter=''; el.style.transition=''; return; }
      el.style.transition='none'; el.style.opacity=1-k; el.style.transform=`translateY(${-k*dy}px)`; el.style.filter=blur?`blur(${k*blur}px)`:''; };
    fade($('#intro .intro-line'),0,.16,10,4);
    fade($('#intro .intro-word'),.04,.26,18,6);
    fade($('#intro .intro-cue'),0,.1,0,0);
    fade($('#introReplay'),0,.1,0,0);
    if(mark&&anchor){
      const k=sstep(.06,.5,p), pr=pin.getBoundingClientRect(), ar=anchor.getBoundingClientRect(), cs=getComputedStyle(mark);
      const baseTop=parseFloat(cs.top)||pr.height*.4, baseSize=parseFloat(cs.width)||112;
      const dx=(ar.left+ar.width/2-pr.left)-pr.width/2, dy=(ar.top+ar.height/2-pr.top)-baseTop, sc=ar.height/baseSize;
      mark.style.transform=`translate(-50%,-50%) translate(${dx*k}px,${dy*k}px) scale(${1+(sc-1)*k})`;
    }
    shEls.forEach(({el,a,b})=>{ const t=sstep(a,b,p); el.style.opacity=t; el.style.transform=t<1?`translateY(${(1-t)*28}px)`:''; el.style.filter=t<1?`blur(${(1-t)*6}px)`:''; });
    stageEl.classList.toggle('show-hero',p>.6);
  }
  function stageFrame(){
    stCur+=(stTgt-stCur)*0.1; if(Math.abs(stTgt-stCur)<0.0005) stCur=stTgt;
    stageApply(stCur);
    stRaf=stCur!==stTgt?requestAnimationFrame(stageFrame):0;
  }
  function stageUpd(){
    if(!stageEl||stageEl.offsetParent===null) return;
    if(reduce){ stageEl.classList.add('static','show-hero'); return; }
    const range=stageEl.offsetHeight-stagePin.offsetHeight;
    stTgt=clamp01(-stageEl.getBoundingClientRect().top/range);
    if(!stRaf) stRaf=requestAnimationFrame(stageFrame);
  }
  addEventListener('scroll',stageUpd,{passive:true});
  addEventListener('resize',()=>{ stageUpd(); stageApply(stCur); });

  /* ---------- logo intro ---------- */
  const LOGO_FRAC=0.3616;
  function runIntro(){
    const sec=$('#intro'), v=$('#introVideo'); if(!sec) return;
    if(sec.dataset.run){ if(reduce||!v||!v.src) return; sec.classList.remove('crisp','landed'); v.currentTime=0; const p=v.play(); if(p&&p.catch) p.catch(()=>{ sec.classList.add('crisp','landed'); }); return; }
    sec.dataset.run=1;
    // the video ends with the square at y=420, 130px tall (in its 1920x1080 frame); land the crisp mark exactly there
    const size=()=>{ const r=sec.getBoundingClientRect(); const sc=Math.max(r.width/1920,r.height/1080), offY=(r.height-1080*sc)/2;
      sec.style.setProperty('--lm',Math.round(LOGO_FRAC*1080*sc)+'px');
      if(!reduce&&v){ sec.style.setProperty('--lt',(offY+420*sc).toFixed(1)+'px'); sec.style.setProperty('--ls',(130*sc).toFixed(1)+'px'); } };
    size(); addEventListener('resize',size);
    // the video itself glides the square up to the landed spot, so the crisp mark snaps straight there
    const land=()=>{ if(sec.classList.contains('crisp')) return; sec.classList.add('snap','crisp','landed'); requestAnimationFrame(()=>requestAnimationFrame(()=>sec.classList.remove('snap'))); };
    window.introLand=land;
    if(reduce||!v){ land(); return; }
    v.addEventListener('canplay',()=>{ v.classList.add('ready'); const p=v.play(); if(p&&p.catch) p.catch(land); },{once:true});
    v.addEventListener('timeupdate',()=>{ if(v.duration && v.currentTime>v.duration-0.3) land(); });
    v.addEventListener('ended',land); v.addEventListener('error',land);
    setTimeout(land,30000);
    const px=Math.max(innerWidth,innerHeight*16/9)*(devicePixelRatio||1);
    v.src=media(px>2600?'intro-4k.mp4':px>1400?'intro-hd.mp4':'intro.mp4');
  }
  document.addEventListener('click',e=>{ if(e.target.closest('#introReplay')) runIntro(); });
  runIntro(); stageUpd();
  })();
  /* service pages: timeline fills as you scroll */
  (()=>{ const steps=[...document.querySelectorAll('#svcSteps .tl-step')]; if(!steps.length) return;
    if('IntersectionObserver' in window && !reduce){
      const io2=new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('lit'); io2.unobserve(e.target);} }),{rootMargin:'0px 0px -30% 0px'});
      steps.forEach(x=>io2.observe(x));
    } else steps.forEach(x=>x.classList.add('lit')); })();
  armReveal(document.body);
  playVideos(document.body);
  /* ---------- cookie banner (Google Consent Mode v2; defaults are set in the <head> snippet) ---------- */
  (()=>{
    const KEY='ia_consent'; let saved=null; try{ saved=localStorage.getItem(KEY); }catch(_){}
    const apply=v=>{ const g=v==='granted'?'granted':'denied';
      if(typeof window.gtag==='function') gtag('consent','update',{analytics_storage:g,ad_storage:g,ad_user_data:g,ad_personalization:g});
      if(typeof window.clarity==='function') clarity('consent',v==='granted'); };
    if(saved){ apply(saved); return; }
    const b=document.createElement('div'); b.className='ia-site ia-cookie'; b.setAttribute('role','dialog'); b.setAttribute('aria-label','Cookie choices');
    b.innerHTML='<div class="ia-cookie-in"><p><b>Cookies help us see which pages bring in calls.</b> We use them for analytics and ads. You can say no and the site works the same. <a href="/privacy-policy/">Privacy Policy</a></p><div class="ia-cookie-b"><button type="button" class="btn btn-line" data-c="denied">No thanks</button><button type="button" class="btn btn-pink" data-c="granted">Accept</button></div></div>';
    b.addEventListener('click',e=>{ const x=e.target.closest('[data-c]'); if(!x) return; try{ localStorage.setItem(KEY,x.dataset.c); }catch(_){} apply(x.dataset.c); b.remove(); });
    setTimeout(()=>document.body.appendChild(b),1200);
  })();
})();
/* IA-FLOW-2026-10-19 mobile bar */
(function(){try{if(document.querySelector('.ia-mbar'))return;var d=document.createElement('div');d.className='ia-mbar';d.innerHTML='<a class="p" href="/build-my-website/">Build My Website</a><a class="c" href="tel:+19315355673">Call</a>';document.body.appendChild(d);document.body.classList.add('has-mbar');}catch(e){}})();

/* IA-HOME-2026-10-20 strategy call + revenue calculator */
(function(){try{
  document.addEventListener('click',function(e){var t=e.target.closest('[data-meet]'); if(!t) return; e.preventDefault(); var m=document.getElementById('cwMeet'); if(m){ var cw=document.getElementById('cw'), bar=document.getElementById('cwForm'), inp=document.getElementById('cwIn'); if(cw&&!cw.classList.contains('open')&&bar){ if(inp) inp.value=''; if(bar.requestSubmit) bar.requestSubmit(); else bar.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true})); } setTimeout(function(){ m.click(); },60); } else { var b=document.querySelector('[data-book]'); if(b) b.click(); else location.href='tel:+19315355673'; }});
  var root=document.getElementById('rcCalc'); if(!root) return;
  var job=root.querySelector('#rcJob'), win=root.querySelector('#rcWin'), leads=root.querySelector('#rcLeads');
  var oJob=root.querySelector('#rcJobOut'), oWin=root.querySelector('#rcWinOut'), oLeads=root.querySelector('#rcLeadsOut'), mo=root.querySelector('#rcMo'), yr=root.querySelector('#rcYr');
  function f(n){return '$'+Math.round(n).toLocaleString('en-US');}
  function run(){ var J=+job.value, W=+win.value, L=+leads.value; oJob.textContent=f(J); oWin.textContent=W+' of 10'; oLeads.textContent=L; var m=J*(W/10)*L; mo.textContent=f(m)+'/mo'; yr.textContent='About '+f(m*12)+' a year in new jobs'; }
  [job,win,leads].forEach(function(x){x.addEventListener('input',run);}); run();
}catch(e){}})();

/* ===== Welcome to 2027 page: runs only where #y27 exists ===== */
try{(function(){
var R=document.getElementById('y27'); if(!R||R.dataset.on) return; R.dataset.on='1';
var $=function(s){return R.querySelector(s)}, $$=function(s){return Array.prototype.slice.call(R.querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
var usd=function(n){return '$'+Math.round(n).toLocaleString('en-US')};
var cl=function(x){return Math.max(0,Math.min(1,x))};
function count(el,to){
  var from=+(el.dataset.n||0); el.dataset.n=to; if(el._r) cancelAnimationFrame(el._r);
  if(calm){el.textContent=usd(to);return}
  var t0=performance.now();
  (function f(t){var k=cl((t-t0)/800); k=1-Math.pow(1-k,3); el.textContent=usd(from+(to-from)*k); if(k<1) el._r=requestAnimationFrame(f)})(t0);
}

/* parts the page editor drops from page content: icons, sliders, the lights */
(function(){
  if($('#y27-job')) return;
  var svg=function(p){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+p+'"/></svg>'};
  $('.greet .btn').insertAdjacentHTML('beforeend',' '+svg('M12 5v14M6 13l6 6 6-6'));
  $('.meet').setAttribute('data-meet','');
  $('.wish').insertAdjacentHTML('afterbegin','<svg class="wire" viewBox="0 0 1440 190" aria-hidden="true"></svg>');
  [['job','Average job','$1,500',200,20000,100,1500],['win','Good leads you win','4 of 10',1,10,1,4],['more','Extra good leads a month','8',1,40,1,8]].forEach(function(a,i){
    var id='y27-'+a[0];
    $$('.sl>div')[i].innerHTML='<label for="'+id+'">'+a[1]+' <output for="'+id+'">'+a[2]+'</output></label><input type="range" id="'+id+'" min="'+a[3]+'" max="'+a[4]+'" step="'+a[5]+'" value="'+a[6]+'">';
  });
})();

/* the doorway */
(function(){
  var stage=$('.stage'),pin=$('.pin'),slot=$('.slot'),pink=$('.pinkl'),gate=$('.gate'),roll=$('.roll'),say=$('.say');
  if(calm||!window.CSS||!CSS.supports('clip-path','inset(1px)')) return;
  R.classList.add('live');
  var cx,cy,h,hole,W,H,far,tick=false;
  function size(){
    var a=pin.getBoundingClientRect(),b=slot.getBoundingClientRect();
    W=a.width;H=a.height;cx=b.left-a.left+b.width/2;cy=b.top-a.top+b.height/2;h=b.width/2;
    hole=h-parseFloat(getComputedStyle(slot).borderTopWidth);
    far=Math.max(cx,W-cx,cy,H-cy)/hole*1.03;
    roll.style.fontSize=getComputedStyle(slot).fontSize; draw();
  }
  function box(r){return 'inset('+(cy-r)+'px '+(W-cx-r)+'px '+(H-cy-r)+'px '+(cx-r)+'px)'}
  function draw(){
    tick=false;
    var p=cl(-stage.getBoundingClientRect().top/(stage.offsetHeight-H)), z=cl(p/.7), s=Math.pow(far,z);
    pink.style.clipPath=box(h*s); gate.style.clipPath=box(hole*s);
    roll.style.transform='translate('+cx+'px,'+cy+'px) scale('+Math.min(s,9)+')';
    roll.style.opacity=1-cl((z-.3)/.32);
    var k=cl((p-.5)/.2); say.style.opacity=k; say.style.transform='translateY('+(1-k)*34+'px)';
  }
  addEventListener('scroll',function(){if(!tick){tick=true;requestAnimationFrame(draw)}},{passive:true});
  addEventListener('resize',size); size();
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(size);
  requestAnimationFrame(function(){requestAnimationFrame(function(){R.classList.add('turned')})});
})();

/* gentle entrance, only for blocks still below the fold */
if(!calm&&'IntersectionObserver' in window){
  var seen=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('rise');seen.unobserve(e.target)}})},{rootMargin:'0px 0px 40px 0px'});
  $$('.go h2,.go .big,.hub h2,.phone,.rev h2,.desk,.calc>div,.team h2,.wish h2').forEach(function(e){if(e.getBoundingClientRect().top>innerHeight) seen.observe(e)});
}

/* sample posts, shared by the Hub and Rev Engine */
var ART={
blog:'<svg viewBox="0 0 320 196" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#fbe3cf" d="M0 0h320v196H0z"/><path fill="#e6b893" d="M0 160h320v36H0z"/><path fill="#2f5d62" d="M22 0h86v78H22zM212 0h86v78h-86zM22 112h276v52H22z"/><path fill="#437b80" d="M30 0h32v70H30zM68 0h32v70H68zM220 0h32v70h-32zM258 0h32v70h-32zM30 122h40v34H30zM78 122h40v34H78zM202 122h40v34h-40zM250 122h40v34h-40z"/><path fill="#cfe9f1" d="M122 14h76v64h-76z"/><path fill="#fff" d="M157 14h6v64h-6zM122 43h76v6h-76zM16 102h288v11H16z"/><path fill="#26262b" d="M130 113h60v51h-60z"/><path fill="#ffb35c" d="M139 128h42v24h-42z"/><path fill="#e3127a" d="M232 84h36c0 12-6 18-18 18s-18-6-18-18z"/><path fill="#8fc06a" d="M54 102V88c-10 0-14-6-14-14 10 0 14 5 16 11 2-8 8-13 17-12 0 9-5 15-15 15v14z"/><path fill="#9aa1ad" d="M142 100V88h28v12zM168 90h12v4h-12z"/></svg>',
map:'<svg viewBox="0 0 320 196" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#dff0e4" d="M0 0h320v196H0z"/><path fill="#bfe0ea" d="M0 150c70-30 120 26 190 4s90-30 130-18v60H0z"/><path stroke="#fff" stroke-width="16" fill="none" d="M-10 62l340 46M92-10l-22 220M236-10l-14 220"/><path stroke="#fff" stroke-width="7" fill="none" d="M-10 118l340 34M160-10l-10 220"/><path fill="#b9d8c1" d="M106 14h38v30h-38zM252 126h40v14h-40z"/><path fill="#0a0a0c" opacity=".16" d="M136 138a32 8 0 1064 0 32 8 0 10-64 0z"/><path fill="#e3127a" d="M168 138c-32-38-42-52-42-70a42 42 0 1184 0c0 18-10 32-42 70z"/><path fill="#fff" d="M168 40l19 24h-10l15 19h-20v15h-8V83h-20l15-19h-10z"/></svg>',
tik:'<svg viewBox="0 0 320 196" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#1d1a3a" d="M0 0h320v196H0z"/><path fill="#37316b" d="M96 34h206v162H96z"/><path fill="#2a2556" d="M96 34h206v10H96z"/><path fill="#e3127a" d="M118 56h162v44H118z"/><path fill="#ffd23f" d="M118 56h162v4H118zM118 96h162v4H118z"/><text x="199" y="87" text-anchor="middle" font-family="Archivo,Arial,sans-serif" font-weight="900" font-size="26" letter-spacing="1" fill="#fff">BAKERY</text><path fill="#ffe7a6" d="M118 114h74v82h-74zM206 114h36v82h-36zM254 114h26v82h-26z"/><path fill="#fff" d="M126 164h58v5h-58zM134 146h12v18h-12zM154 150h20v14h-20z" opacity=".8"/><path stroke="#c9c9d1" stroke-width="5" fill="none" d="M42 196L72 50M70 196L96 58M48 168h27M53 142h27M58 116h27M63 90h27"/><path fill="#e8b48f" d="M52 48a15 15 0 1130 0v6a15 15 0 11-30 0z"/><path fill="#ffd23f" d="M49 46a18 17 0 0136 0h6v6H49z"/><path fill="#ff7a1a" d="M46 72h42l30-8 4 12-32 14v34H46z"/><path fill="#3a5bd9" d="M46 122h18v42H48zM70 122h20l-4 36H72z"/></svg>',
van:'<svg viewBox="0 0 320 196" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fill="#ffc6de" d="M0 0h320v196H0z"/><path fill="#ff9ec6" d="M0 112c60-30 110-18 160-4s110 14 160-10v60H0z"/><path fill="#8fc06a" d="M0 150h320v46H0z"/><path fill="#f3f3f6" d="M58 92h204v66H58z"/><path fill="#ffd6e6" d="M58 92h204v66H58z" opacity=".6"/><path fill="#fff" d="M40 94C90 78 124 54 160 18c36 36 70 60 120 76z"/><path fill="#e3127a" d="M160 18c-20 26-38 52-50 76H78c34-18 60-44 82-76zM160 18c20 26 38 52 50 76h32c-34-18-60-44-82-76z"/><path fill="#fff" d="M40 94h30a15 11 0 01-30 0zM100 94h30a15 11 0 01-30 0zM160 94h30a15 11 0 01-30 0zM220 94h30a15 11 0 01-30 0z"/><path fill="#e3127a" d="M70 94h30a15 11 0 01-30 0zM130 94h30a15 11 0 01-30 0zM190 94h30a15 11 0 01-30 0zM250 94h30a15 11 0 01-30 0z"/><path fill="#8a6a52" d="M44 100h5v62h-5zM271 100h5v62h-5z"/><path fill="#fff" d="M92 142h52l6 32H86zM176 142h52l6 32h-64z"/><path fill="#ffd23f" d="M112 142v-10h12v10zM196 142v-10h12v10z"/><path fill="#3a5bd9" d="M70 150h12v24H70zM238 150h12v24h-12z"/></svg>'};
var P=[
{a:'map',b:'Tree service',d:'Mon',c:'Google Business Profile',t:'Storm cleanup, done this week',x:'Monday, January 4 at 10:00 AM',q:'Found you on Google. A big limb came down on our fence. Can you come take a look?',r:'Quote requested',v:[900,1800,3200]},
{a:'blog',b:'Kitchen remodeler',d:'Tue',c:'Blog',t:'What a kitchen remodel costs in 2027',x:'Tuesday, January 5 at 9:00 AM',q:'I read your article on remodel costs. Can we set a time for you to come measure?',r:'Hot prospect',v:[12000,18000,26000]},
{a:'tik',b:'Sign shop',d:'Wed',c:'TikTok',t:'Watch a storefront sign go up',x:'Wednesday, January 6 at 6:30 PM',q:'I saw your video. We open in March, and we need a sign like that one.',r:'Quote requested',v:[3500,5500,8000]},
{a:'van',b:'Event rentals',d:'Thu',c:'Instagram and Facebook',t:'Tents and tables for spring weddings',x:'Thursday, January 7 at noon',q:'Hi, do you buy used folding chairs?',r:'Wrong service',v:[]}];

/* Content Hub: tap, or swipe the card */
(function(){
  var deck=$('.deck'),week=$('.week'),acts=$('.acts'),notes=$('.notes'),left=$('.left'),live=$('.hubsay'),at=0,cards=[],st;
  function list(){
    week.innerHTML=P.map(function(p,i){var s=st[i];return '<li class="'+(s?s[0]:'')+'"><span>'+p.d+'</span><div><b>'+p.t+'</b><br><span>'+p.b+', '+p.c+'</span></div><em>'+(s?s[1]:'Scheduled')+'</em></li>'}).join('');
  }
  function stack(){
    cards.forEach(function(c,i){var k=i-at;c.classList.toggle('n1',k===1);c.classList.toggle('n2',k===2);c.style.visibility=k>2?'hidden':'';c.setAttribute('aria-hidden',k!==0)});
    var n=P.length-at; left.textContent=n?n+' to review':'All done'; acts.style.visibility=n?'':'hidden';
  }
  function go(ok,why){
    if(at>=P.length) return;
    var c=cards[at],p=P[at]; c.style.transform=''; c.classList.add(ok?'r':'l');
    st[at]=ok?['ok','Approved']:['chg','Changes requested']; live.textContent=st[at][1]+': '+p.t+(why?'. '+why:'')+'.';
    at++; notes.hidden=true; list(); stack();
    if(at===P.length) end();
  }
  function end(){
    var ok=st.filter(function(s){return s[0]==='ok'}).length,d=document.createElement('div');
    d.className='done'; d.innerHTML='<i></i><h3>That’s your week.</h3><p>'+(ok===4?'All four posts approved.':ok+' approved, '+(4-ok)+' sent back to us with your note.')+'</p><button type="button" class="no2">Start over</button>';
    deck.appendChild(d); d.querySelector('button').onclick=function(){start();$('.yes').focus({preventScroll:true})};
  }
  function drag(c){
    var x0=null,dx=0;
    c.addEventListener('pointerdown',function(e){if(c!==cards[at]||!notes.hidden) return;x0=e.clientX;dx=0});
    c.addEventListener('pointermove',function(e){if(x0===null) return;dx=e.clientX-x0;if(Math.abs(dx)>6){c.classList.add('drag');try{c.setPointerCapture(e.pointerId)}catch(_){}c.style.transform='translateX('+dx+'px) rotate('+dx/22+'deg)'}});
    function up(){if(x0===null) return;x0=null;c.classList.remove('drag');c.style.transform='';if(dx>90) go(true);else if(dx<-90) ask()}
    c.addEventListener('pointerup',up);c.addEventListener('pointercancel',function(){x0=null;dx=0;c.classList.remove('drag');c.style.transform=''});
  }
  function ask(){notes.hidden=false;notes.querySelector('button').focus({preventScroll:true})}
  function start(){
    at=0;st=[];deck.innerHTML='';
    cards=P.map(function(p,i){var c=document.createElement('article');c.className='card';c.style.zIndex=P.length-i;c.innerHTML=ART[p.a]+'<div><p><b>'+p.b+'</b>, '+p.c+'</p><h3>'+p.t+'</h3><p>'+p.x+'</p></div>';deck.appendChild(c);drag(c);return c});
    list();stack();
  }
  $('.yes').onclick=function(){go(true)}; $('.no').onclick=ask;
  Array.prototype.forEach.call(notes.querySelectorAll('button'),function(b){b.onclick=function(){go(false,b.textContent);(at<P.length?$('.yes'):deck.querySelector('.done button')).focus({preventScroll:true})}});
  notes.addEventListener('keydown',function(e){if(e.key==='Escape'){notes.hidden=true;$('.no').focus({preventScroll:true})}});
  start();
})();

/* Rev Engine: thumbs up, then what the job was worth */
(function(){
  var call=$('.call'),rows=$('.rows'),big=$('.score strong'),live=$('.revsay'),order=[1,0,2,3],n,val,split;
  var UP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 11v9H3v-9zM7 11l4-8a2.5 2.5 0 012.5 2.5V9h5a2 2 0 012 2.3l-1.2 6.9a2 2 0 01-2 1.8H7"/></svg>';
  var DN=UP.replace('<svg','<svg style="transform:rotate(180deg)"');
  var TEL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2"/></svg>';
  function wave(s){var o='';for(var i=0;i<44;i++){o+='<i style="height:'+Math.round(18+Math.abs(Math.sin(i*.9+s)*Math.cos(i*.37+s*2))*82)+'%"></i>'}return '<div class="wave" aria-hidden="true">'+o+'</div>'}
  function est(i){return P[i].v[1]||0}
  function sum(){return val.reduce(function(a,b){return a+(b||0)},0)}
  function all(){return P.reduce(function(a,p,i){return a+(val[i]===undefined?est(i):val[i])},0)}
  split=document.createElement('div'); split.className='split'; split.innerHTML='<div aria-hidden="true"><i></i><i></i></div><p><b></b> confirmed by you</p><p><b></b> AI estimate</p>';
  big.parentNode.appendChild(split);
  function board(){
    var top=Math.max.apply(0,P.map(function(p,i){return val[i]===undefined?est(i):val[i]})),over=n>=4,tot=all(),yes=sum(),b=split.querySelectorAll('b'),f=split.querySelectorAll('i');
    if(!rows.children.length) rows.innerHTML=order.map(function(i){return '<li><u></u><b>'+P[i].t+'</b><strong></strong><span>'+P[i].b+', '+P[i].c+'</span><em></em></li>'}).join('');
    order.forEach(function(i,k){
      var li=rows.children[k],v=val[i],e=li.querySelector('em');
      li.querySelector('strong').textContent=v===undefined?(est(i)?'~'+usd(est(i)):'$0'):usd(v);li.classList.toggle('sure',v!==undefined);
      li.querySelector('u').style.transform='scaleX('+(top?(v===undefined?est(i):v)/top:0)+')';
      var g=v===undefined?'AI estimate':!over?(v?'Confirmed':'Not a good call'):v===0?'Cut':v===top?'Grow':'Keep';
      e.textContent=g;e.className=over?g.toLowerCase():'';
    });
    b[0].textContent=usd(yes);b[1].textContent=usd(tot-yes);f[0].style.width=(tot?yes/tot*100:0)+'%';f[1].style.width=(tot?(tot-yes)/tot*100:0)+'%';
    count(big,tot);
  }
  function put(i,v,foc){val[i]=v;n++;live.textContent=v?usd(v)+' confirmed for '+P[i].c+'. Top Line Score '+usd(all())+'.':'Marked as not a good call.';board();show(foc)}
  function show(foc){
    if(n>=4){
      call.innerHTML='<div class="fin"><h3>'+(sum()?'Now you know what to grow.':'No good calls this time.')+'</h3><p class="big" style="color:inherit">Your Top Line Score adds up the good calls, forms and sales. We both see what’s making you money, what to cut and where to grow.</p><div class="go2"><a class="btn" href="#y27-calc">Try your own numbers</a><button type="button" class="no2">Start over</button></div></div>';
      call.querySelector('button').onclick=function(){begin(true)}; if(foc) call.querySelector('button').focus({preventScroll:true}); return;
    }
    var i=order[n],p=P[i];
    call.innerHTML='<div class="from">'+TEL+'<div><b>Call '+(n+1)+' of 4, '+p.b.toLowerCase()+'</b>Came from: '+p.c+'</div></div>'+wave(i+1)+'<blockquote>“'+p.q+'”</blockquote><p class="ai"><b>AI review</b> '+(p.v.length?'Good call. '+p.r+', about '+usd(est(i))+'.':'Not a good call. '+p.r+'.')+'</p><div class="ask"><p>Was this a good call?</p><div class="thumbs"><button type="button">'+UP+'Good call</button><button type="button" class="no2">'+DN+'Bad call</button></div></div>';
    var b=call.querySelectorAll('button'),ask=call.querySelector('.ask');
    b[1].onclick=function(){put(i,0,true)};
    b[0].onclick=function(){
      var opts=p.v.length?p.v:[250,500,1000];
      ask.innerHTML='<p>What is this lead worth?</p><div class="worth">'+opts.map(function(v){return '<button type="button">'+usd(v)+'</button>'}).join('')+'</div>';
      Array.prototype.forEach.call(ask.querySelectorAll('button'),function(x,k){x.onclick=function(){put(i,opts[k],true)}});
      ask.querySelector('button').focus({preventScroll:true});
    };
    if(foc) b[0].focus({preventScroll:true});
  }
  function begin(foc){n=0;val=[];board();show(foc)}
  begin(false);
})();

/* calculator */
(function(){
  var J=$('#y27-job'),W=$('#y27-win'),L=$('#y27-more'),out=$$('.sl output'),big=$('.yearly strong'),per=$('.per'),bars=$$('.bars i'),txt=$('.yearly .btn');
  big.dataset.n=57600;
  function run(){
    var j=+J.value,w=+W.value,l=+L.value,m=j*w/10*l;
    [J,W,L].forEach(function(x){x.style.setProperty('--f',(x.value-x.min)/(x.max-x.min)*100+'%')});
    out[0].textContent=usd(j);out[1].textContent=w+' of 10';out[2].textContent=l;
    J.setAttribute('aria-valuetext',usd(j));W.setAttribute('aria-valuetext',w+' of 10');
    big.style.fontSize=m*12>=1e6?'clamp(46px,7.3vw,100px)':'';
    if(calm){big.textContent=usd(m*12)}else count(big,m*12);
    per.textContent='in new jobs by the end of 2027, at '+usd(m)+' a month.';
    var top=Math.pow(m*12/115200,.5);
    bars.forEach(function(b,i){b.style.transform='scaleY('+Math.max(.03,(i+1)/12*Math.min(1,.62+top*.3))+')'});
    txt.href='sms:+19315355673?&body='+encodeURIComponent('Hi Impressions! My 2027 numbers: '+usd(j)+' average job, '+w+' of 10 good leads won, '+l+' extra good leads a month. That comes to about '+usd(m*12)+' for the year. Can we talk about it?');
  }
  [J,W,L].forEach(function(x){x.addEventListener('input',run)}); run();
})();

/* string of lights, and the greeting after the holidays */
(function(){
  var s='<path d="M-20 14C230 120 480 120 720 60S1220 0 1460 96" fill="none" stroke="#3a3a42" stroke-width="3"/>',path;
  var w=$('.wire'); w.innerHTML=s; path=w.querySelector('path'); var len=path.getTotalLength(),o='';
  var col=['#fe0b7f','#ffffff','#ffd23f','#fe0b7f','#6fd3a8'];
  for(var i=1;i<18;i++){var p=path.getPointAtLength(len*i/18),t=((i*37)%17)-8;o+='<g><g transform="translate('+p.x.toFixed(1)+' '+p.y.toFixed(1)+') rotate('+t+')"><path d="M0 0v13" stroke="#3a3a42" stroke-width="3"/><path d="M-14 13h28v28h-28zM-7 20v14h14v-14z" fill-rule="evenodd" fill="'+col[i%5]+'"/></g></g>'}
  w.innerHTML=s+o;
  if(Date.now()>new Date(2027,0,2).getTime()) $('.wish h2').textContent='Happy New Year!';
})();
})();}catch(e){}
