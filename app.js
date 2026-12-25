{
const $=(s,r=document)=>r.querySelector(s),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const iso=(d=new Date)=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const back=n=>{const d=new Date;d.setHours(12);d.setDate(d.getDate()-n);return d};
const br=s=>s.slice(8,10)+'/'+s.slice(5,7);
const eag=`<svg viewBox="0 0 100 100" aria-hidden="true"><g transform="translate(5.4 10.1) scale(.88)">${eagle('#0b57e3')}</g></svg>`,chk='<svg viewBox="0 0 20 20"><path d="M4 10.500l4 4L16 6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ---------- dados: um documento por dia ("d-AAAA-MM-DD"), "cfg" e avaliações ("av-...") ---------- */
let S={};try{S=JSON.parse(localStorage.vg||'{}')}catch{}
let db=null,base='',ready=false,ops=[],chain=Promise.resolve(),falhou=false;
const loc=()=>{try{localStorage.vg=JSON.stringify(S)}catch{}};
const push=k=>{chain=chain.then(()=>db.doc(base+'/'+k).set(JSON.parse(JSON.stringify(S[k])))).then(()=>{falhou=false},()=>{falhou=true;aviso()})};
const mud=(k,fn)=>{S[k]=fn(JSON.parse(JSON.stringify(S[k]||{})));loc();ready?push(k):ops.push([k,fn])};
const aviso=()=>{const e=$('#av');if(e)e.textContent=falhou?'Não consegui salvar na sua conta. Os dados estão guardados só neste aparelho por enquanto.':''};
const cfg=()=>({ritmo:'prog',olho:'?',voz:true,...S.cfg});
const set=(k,v)=>mud('cfg',c=>({...c,[k]:v}));
const feitos=(d=iso())=>S['d-'+d]?.done||{};
const dias=()=>Object.keys(S).filter(k=>k.startsWith('d-')&&Object.keys(S[k].done||{}).length).map(k=>k.slice(2)).sort();
const prog=()=>dias().filter(d=>d>=(cfg().start||''));
const nDia=()=>prog().filter(d=>d<iso()).length+1;
const fase=n=>FASES[n<=7?0:n<=21?1:2];
const troca=id=>id=='tampao'&&cfg().olho=='?'?'melissa':id;
const plano=n=>{let l;if(cfg().ritmo=='todos')l=TODOS.filter(x=>x!='tampao'||cfg().olho!='?');
 else if(n<=7)l=['longe',R1[(n-1)%3],'palming'];
 else if(n<=21)l=['sunning','longe','longeperto','palming',...R2[(n-8)%7]];
 else l=['sunning','longe','longeperto','palming',...R3[(n-22)%7].map(troca)];
 return [...new Set(l)].sort((a,b)=>EX[a].p-EX[b].p)};
const mins=id=>+cfg().min?.[id]||EX[id].min;
const marca=(id,on)=>mud('d-'+iso(),d=>{const x={...d.done};on?x[id]=mins(id):delete x[id];return {...d,done:x}});
const avs=()=>Object.keys(S).filter(k=>k.startsWith('av-')).sort().map(k=>S[k]);

/* ---------- telas ---------- */
let view='hoje',P=null,draft={q:{}};
const topo=t=>`<div class="top">${eag}Vision Guide<span>${t}</span></div>`;
const linha=(id,tick=1)=>{const e=EX[id],ok=id in feitos();return `<div class="row ${ok&&tick?'ok':''}"><button class="go" data-ex="${id}">${fig(id,'still')}<span><b>${e.n}</b><small>${e.s} ·&nbsp;${mins(id)}&nbsp;min</small></span></button><button class="tk" data-tk="${id}" aria-pressed="${ok}" aria-label="${ok?'Desmarcar':'Marcar como feito'}: ${e.n}"><i>${chk}</i></button></div>`};
const V={
hoje(){const n=nDia(),f=fase(n),l=plano(n),ok=feitos(),prox=l.find(x=>!(x in ok)),tot=l.reduce((a,x)=>a+mins(x),0),q=l.filter(x=>x in ok).length;
 const porq=cfg().why;
 return `<header class="hero"><div class="w">${topo(n>45?'Dia '+n:'Dia '+n+' de 45')}<div class="duo">${prox?`<button class="big" data-ex="${prox}" aria-label="Abrir ${EX[prox].n}">${fig(prox)}</button><div class="now"><h1>${EX[prox].n}</h1><p>${EX[prox].s}, ${mins(prox)} min</p><p style="margin-top:16px"><button class="btn" data-ex="${prox}">${q?'Próximo exercício':'Começar o dia'}</button></p></div>`
 :`<div class="big">${icon('fig')}</div><div class="now"><h1>Treino de hoje completo</h1><p>${prog().length} ${prog().length==1?'dia praticado':'dias praticados'}. Comemore: isso ajuda a firmar o hábito.</p></div>`}</div></div></header>
 <main class="w">${n>45&&avs().length<2||n==1&&!avs().length?`<section class="sec"><h2>${n==1?'Antes de começar, tire a medida':'Você passou dos 45 dias'}</h2><p>${n==1?'A autora pede uma avaliação agora e outra depois dos 45 dias. Leva uns 5 minutos.':'Hora de refazer a avaliação e comparar com a primeira. O treino da fase 3 continua.'}</p><p style="margin-top:14px"><button class="btn gh" data-v="aval">Fazer a avaliação</button></p></section>`:''}
 <section class="sec"><h2>Rotina de hoje</h2><p>${cfg().ritmo=='todos'?'Treino completo do livro':`Fase ${f.n.toLowerCase()}. ${f.t}`} ${q} de ${l.length} feitos, ${tot} min no total.</p>
 ${['De manhã','Ao longo do dia','À noite'].map((t,p)=>{const s=l.filter(x=>EX[x].p==p);return s.length?`<h3 class="per">${t}</h3>${s.map(x=>linha(x)).join('')}`:''}).join('')}</section>
 <section class="sec"><h2>Entre uma tela e outra</h2><ul class="li"><li>A cada 50 minutos de tela ou leitura, pare 10.</li><li>Pisque a cada 3 segundos, mais ou menos.</li><li>Gire os olhos devagar, sem forçar, e pisque em cada direção.</li></ul></section>
 ${porq?`<section class="sec"><h2>Seu porquê</h2><p style="color:inherit;font-size:20px">${esc(porq)}</p></section>`:''}<p class="err" id="av" role="status"></p></main>`},
exs(){const g={};TODOS.forEach(x=>(g[EX[x].pil]??=[]).push(x));return `<header class="hero"><div class="w">${topo('')}<h1 style="margin-top:18px">Exercícios</h1><p style="margin-top:6px">Os ${TODOS.length} do app, pelos princípios do método. Faça qualquer um, em qualquer dia.</p></div></header><main class="w">${Object.entries(g).map(([k,l])=>`<h3 class="per">${k}</h3>${l.map(x=>linha(x,0)).join('')}`).join('')}</main>`},
prog(){const p=prog(),n=p.length,h=iso(),t=dias(),sem=[...Array(7)].map((_,i)=>back(6-i));let seq=0;for(let i=t.includes(h)?0:1;t.includes(iso(back(i)));i++)seq++;
 const m=t.reduce((a,d)=>a+Object.values(feitos(d)).reduce((x,y)=>x+(+y||0),0),0),A=avs(),a=A[0],b=A.at(-1),ws=sem.filter(d=>t.includes(iso(d))).length;
 return `<header class="hero"><div class="w">${topo('')}<h1 style="margin-top:18px">Desafio de 45 dias</h1><div class="kp"><p><b>${n}</b><span>dias praticados</span></p><p><b>${seq}</b><span>seguidos</span></p><p><b>${m}</b><span>minutos</span></p></div><div class="dots" role="img" aria-label="${Math.min(n,45)} de 45 dias praticados">${[...Array(45)].map((_,i)=>`<i class="${i<n?'d':''} ${i==n?'h':''}">${i+1}</i>`).join('')}</div></div></header>
 <main class="w"><section class="sec"><h2>Últimos 7 dias</h2><p>Meta do livro: praticar todo dia, ao menos uma vez, e se dar um presente ao cumprir a semana. Um dia perdido não zera nada; o programa espera por você.</p><div class="wk">${sem.map((d,i)=>`<div class="${t.includes(iso(d))?'d':''} ${i==6?'t':''}"><i></i>${['dom','seg','ter','qua','qui','sex','sáb'][d.getDay()]}</div>`).join('')}</div>${ws==7?`<p><b style="color:var(--ink)">Semana cumprida!</b> ${cfg().premio?'Seu prêmio: '+esc(cfg().premio)+'.':'Escolha um presente para você.'}</p>`:''}
 <label class="f" for="premio">Meu prêmio da semana<input id="premio" data-c="premio" maxlength="120" value="${esc(cfg().premio)}" placeholder="Ex.: cinema no sábado"></label></section>
 <section class="sec"><h2>Avaliação da visão</h2>${!a?'<p>Responda agora e de novo no dia 45 para comparar.</p>':A.length==1?`<p>Primeira avaliação em ${br(a.d)}. Média das respostas: ${med(a)}. Refaça no dia 45.</p>`:`<p>De ${br(a.d)} (azul) a ${br(b.d)} (coral). Quanto menor a barra, menos incômodo. Média: ${med(a)} para ${med(b)}.</p><p>Menor parágrafo lido de perto: ${per(a)} para ${per(b)}.</p>${PERG.map((q,i)=>a.q[i]==null||b.q[i]==null?'':`<div class="cmp"><span>${q}</span><b>${+a.q[i]} → ${+b.q[i]}</b><i style="--a:${a.q[i]*10}%;--b:${b.q[i]*10}%"></i></div>`).join('')}`}
 <p style="margin-top:16px"><button class="btn gh full" data-v="aval">${a?'Fazer nova avaliação':'Fazer a primeira avaliação'}</button></p></section></main>`},
aval(){return `<header class="hero"><div class="w">${topo('')}<h1 style="margin-top:18px">Avaliação</h1><p style="margin-top:6px">Pense nas últimas semanas. 0 é nada, 10 é o máximo de incômodo.</p></div></header><main class="w"><section class="sec">${PERG.map((q,i)=>`<div class="q"><label for="q${i}">${q}<b id="o${i}">${draft.q[i]??'–'}</b></label><input type="range" id="q${i}" min="0" max="10" value="${draft.q[i]??0}"></div>`).join('')}</section>
 <section class="sec"><h2>Visão de perto</h2><p>Sem óculos ou lentes, segure o celular a 30 cm. Qual o menor parágrafo que você reconhece? Teste com os dois olhos e depois com cada um. Use sempre o mesmo aparelho e a mesma luz.</p><div class="near">${TXT.map(([s,t],i)=>`<p style="font-size:${s}px"><b>${i+1}</b><span>${t}</span></p>`).join('')}</div>
 <div class="tri">${[['a','Dois olhos'],['d','Direito'],['e','Esquerdo']].map(([k,t])=>`<label class="f" for="n${k}">${t}<select id="n${k}"><option value="">–</option>${TXT.map((_,i)=>`<option ${draft[k]==i+1?'selected':''}>${i+1}</option>`).join('')}</select></label>`).join('')}</div>
 <p style="margin-top:12px">Se um olho leu bem menos que o outro, informe em Ajustes qual é o mais forte. O livro também traz um teste de longe, com tabela impressa, no site da autora.</p>
 <p class="err" id="ae" role="alert"></p><p style="margin-top:14px"><button class="btn full" id="sv">Salvar avaliação</button></p></section></main>`},
ajus(){const c=cfg();return `<header class="hero"><div class="w">${topo('')}<h1 style="margin-top:18px">Ajustes</h1></div></header><main class="w"><section class="sec">
 <label class="f" for="why" style="margin-top:0">Meu porquê<textarea id="why" data-c="why" rows="2" maxlength="240" placeholder="Que motivo concreto faz você cuidar dos olhos?">${esc(c.why)}</textarea></label>
 <label class="f" for="ritmo">Ritmo do treino<select id="ritmo" data-c="ritmo"><option value="prog" ${c.ritmo=='prog'?'selected':''}>Progressivo, em 3 fases</option><option value="todos" ${c.ritmo=='todos'?'selected':''}>Completo, tudo todo dia</option></select></label>
 <label class="f" for="olho">Olho mais forte<select id="olho" data-c="olho">${[['?','Não sei ou são iguais'],['d','Direito'],['e','Esquerdo']].map(([v,t])=>`<option value="${v}" ${c.olho==v?'selected':''}>${t}</option>`).join('')}</select></label><p style="color:var(--mut);margin-top:6px">Sem essa informação, o app troca o tampão pelo exercício Melissa.</p>
 <div style="margin-top:14px"><label class="sw" for="voz">Voz lendo cada passo<input type="checkbox" id="voz" ${c.voz?'checked':''}></label></div></section>
 <section class="sec"><h2>Como a rotina foi montada</h2>${FASES.map(f=>`<p style="margin-top:12px"><b style="color:var(--ink)">${f.n}, ${f.d}.</b> ${f.t}</p>`).join('')}<p style="margin-top:12px">Do livro vêm os exercícios, os tempos indicados, o começo pelo relaxamento e o desafio de 45 dias. A divisão em fases e o rodízio são do app: a autora recomenda fazer tudo todos os dias, o que dá mais de uma hora e meia. Para isso, use o ritmo completo.</p></section>
 <section class="sec"><h2>Cuidados</h2><div class="warn"><b>Este app não substitui o oftalmologista.</b><ul class="li"><li>Não pare colírio, tratamento, óculos para dirigir ou consultas por causa dos exercícios. Use óculos de sol quando precisar.</li><li>Se você tem glaucoma, doença da retina, alta miopia, cirurgia recente ou inflamação, converse com o médico antes.</li><li>Procure atendimento urgente se surgirem de repente clarões, muitas moscas volantes, uma sombra no campo de visão, perda de visão ou dor forte.</li></ul></div>
 <p style="margin-top:14px">Os efeitos descritos nos exercícios são a visão da autora. Estudos não mostram que exercícios assim reduzam o grau de miopia, hipermetropia ou astigmatismo.</p></section>
 <section class="sec"><h2>Cópia dos seus dados</h2><p>Leva progresso, avaliações e ajustes para outro aparelho ou outra versão do app. Copie aqui, cole lá e toque em Restaurar.</p><p style="margin-top:12px"><button class="btn gh" id="cp">Copiar meus dados</button></p><label class="f" for="bk">Colar dados copiados<textarea id="bk" rows="2" autocapitalize="off" autocomplete="off" spellcheck="false"></textarea></label><p style="margin-top:12px"><button class="btn gh" id="rs">Restaurar</button></p><p id="bm" role="status" style="margin-top:10px;font-weight:600"></p></section>
 <section class="sec"><h2>Recomeçar</h2><p>Volta ao dia 1. O histórico e as avaliações ficam guardados.</p><p style="margin-top:12px"><button class="btn gh" id="rst">${draft.rst?'Toque de novo para confirmar':'Recomeçar do dia 1'}</button></p></section>
 <p style="color:var(--mut);margin-top:28px;font-size:15px">Baseado em “Abra seus olhos”, de Tatiana Gebrael (Buzz Editora). App de uso pessoal, sem vínculo com a autora.</p></main>`}
};
const med=a=>{const v=Object.values(a.q).filter(x=>x!=null);return v.length?(v.reduce((x,y)=>x+y,0)/v.length).toFixed(1).replace('.',','):'–'};
const per=a=>a.a||'não informado';
const draw=()=>{$('#v').innerHTML=V[view]();document.querySelectorAll('nav button').forEach(b=>b.dataset.v==view||view=='aval'&&b.dataset.v=='prog'?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));aviso()};
const go=v=>{view=v;draft.rst=0;draw();scrollTo(0,0)};

/* ---------- detalhe e treino guiado ---------- */
let R=null,ac=null,wl=null,foco=null;
const olho=()=>({d:'direito',e:'esquerdo'})[cfg().olho];
const passo=(id,t)=>id=='tampao'&&olho()?t.replace('o olho mais forte','o olho '+olho()):t;
const bip=(f=660,n=1)=>{if(!ac)return;for(let i=0;i<n;i++){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.45;o.frequency.value=f*(1+i*.25);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.25,t+.03);g.gain.exponentialRampToValueAtTime(.001,t+1);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+1.100)}};
const fala=t=>{if(!cfg().voz)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='pt-BR';u.rate=.95;const v=speechSynthesis.getVoices().find(v=>/^pt[-_]BR/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch{}};
const cala=()=>{try{speechSynthesis.cancel()}catch{}};
const abre=()=>{const p=$('#p');p.hidden=false;document.body.style.overflow='hidden'};
const fecha=()=>{clearInterval(R?.iv);R=null;P=null;cala();wl?.release?.().catch(()=>{});wl=null;$('#p').hidden=true;document.body.style.overflow='';draw();foco&&$(`[data-ex="${foco}"]`)?.focus({preventScroll:true})};
const det=id=>{P=foco=id;const e=EX[id];$('#p').innerHTML=`<div class="w"><button class="x" data-a="x">‹ Voltar</button><div class="duo"><div class="big">${fig(id)}</div><div class="now"><h1>${e.n}</h1><p>${e.s}</p><div class="stp"><button data-a="-" aria-label="Menos um minuto">−</button><span id="mn">${mins(id)} min</span><button data-a="+" aria-label="Mais um minuto">+</button></div><p style="font-size:15px">No livro: ${e.tb}.</p></div></div>
 ${e.mat?`<div class="box"><b>Separe antes</b>${e.mat}</div>`:''}
 <ol>${(e.g?e.g.map(x=>x[1]):[e.pre,...e.cy.map(x=>x[1])]).map(t=>`<li>${passo(id,t)}</li>`).join('')}</ol>
 ${e.cu?`<div class="box"><b>Cuidado</b>${e.cu}</div>`:''}<p style="margin-top:16px"><b>Para que serve, segundo o livro.</b> ${e.pq}</p>
 <div class="sticky"><button class="btn full" data-a="go">Iniciar com cronômetro</button></div></div>`;abre();$('#p').scrollTop=0;$('.x').focus({preventScroll:true})};
const cues=(id,T)=>{const e=EX[id],o=[];if(e.g){const s=e.g.reduce((a,x)=>a+x[0],0);let t=0;for(const [w,x] of e.g){o.push([t,passo(id,x)]);t+=w/s*T}}else for(let t=0,i=0;t<T;i++){const c=e.cy[i%e.cy.length];o.push([t,c[1],c[2]]);t+=c[0]}return o};
const mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
const ini=id=>{try{ac??=new (window.AudioContext||window.webkitAudioContext);ac.resume()}catch{}
 navigator.wakeLock?.request('screen').then(w=>{R?wl=w:w.release()},()=>{});
 const T=mins(id)*60;R={id,T,c:cues(id,T),el:0,t0:Date.now(),on:true,i:-1};
 $('#p').innerHTML=`<div class="w run"><button class="x" data-a="x">‹ Sair</button><div class="big" id="rf">${fig(id)}</div><p class="say" id="sy"></p><div class="clk" id="ck" role="timer"></div><div class="pb"><i id="pb"></i></div><div class="bar"><button class="btn" data-a="pz" id="pz">Pausar</button><button class="btn gh" data-a="ok">Já terminei</button></div><p style="font-size:15px;text-align:center;margin-top:14px">Um som avisa a troca de passo e o fim. Deixe o celular fora do silencioso e a tela acesa.</p></div>`;
 $('#p').scrollTop=0;bip();R.iv=setInterval(tic,250);tic()};
const tic=()=>{if(!R)return;const s=R.el+(R.on?(Date.now()-R.t0)/1000:0);if(s>=R.T)return fim();
 let i=R.c.findLastIndex(c=>c[0]<=s);if(i!=R.i){if(R.i>=0)bip(i%2?520:660);R.i=i;const c=R.c[i],e=$('#sy');e.textContent=i>1&&c[2]?c[2]:c[1];e.classList.toggle('w1',i>1&&!!c[2]);fala(i>1&&c[2]?c[2]:c[1])}
 $('#ck').textContent=mmss(Math.ceil(R.T-s));$('#pb').style.width=s/R.T*100+'%'};
const pausa=()=>{if(R.on)R.el+=(Date.now()-R.t0)/1000,cala();else R.t0=Date.now();R.on=!R.on;$('#pz').textContent=R.on?'Pausar':'Continuar';$('#rf').classList.toggle('still',!R.on)};
const fim=()=>{const id=R.id;clearInterval(R.iv);R=null;wl?.release?.().catch(()=>{});wl=null;bip(660,3);marca(id,true);const l=plano(nDia()),ok=feitos(),px=l.find(x=>!(x in ok)),q=l.filter(x=>x in ok).length;fala(px?'Muito bem. Exercício concluído.':'Parabéns. Treino de hoje completo.');
 $('#p').innerHTML=`<div class="w run"><button class="x" data-a="x">‹ Hoje</button><div class="big">${px?fig(px):icon('fig')}</div><div class="now" style="margin-top:8px"><h1>${px?'Muito bem!':'Treino completo!'}</h1><p>${px?`${q} de ${l.length} feitos hoje. A seguir: ${EX[px].n}, ${mins(px)} min.`:'Você cuidou dos seus olhos hoje. Dê um tapinha no próprio ombro.'}</p></div><div class="bar" style="margin-top:26px">${px?`<button class="btn" data-ex="${px}">Fazer agora</button>`:''}<button class="btn ${px?'gh':''}" data-a="x">${px?'Depois':'Voltar ao início'}</button></div></div>`;$('#p').scrollTop=0;$('#p .btn').focus({preventScroll:true})};

addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.v)go(d.v);else if(d.ex)det(d.ex);else if(d.tk){marca(d.tk,!(d.tk in feitos()));const y=scrollY;draw();scrollTo(0,y);$(`[data-tk="${d.tk}"]`)?.focus({preventScroll:true})}
 else if(d.a=='x')fecha();else if(d.a=='go')ini(P);else if(d.a=='pz')pausa();else if(d.a=='ok')fim();
 else if(d.a=='+'||d.a=='-'){const m=Math.min(60,Math.max(1,mins(P)+(d.a=='+'?1:-1)));set('min',{...cfg().min,[P]:m});$('#mn').textContent=m+' min'}
 else if(b.id=='rst'){if(draft.rst){draft.rst=0;const h=iso();mud('d-'+h,x=>({...x,done:{}}));set('start',h);go('hoje')}else{draft.rst=1;b.textContent='Toque de novo para confirmar'}}
 else if(b.id=='cp'){const t=JSON.stringify({app:'vision-guide',S}),ok=()=>$('#bm').textContent='Copiado. Guarde em uma nota ou cole no outro app.',no=()=>{$('#bk').value=t;$('#bk').select();$('#bm').textContent='Selecione o texto da caixa e copie.'};try{navigator.clipboard.writeText(t).then(ok,no)}catch{no()}}
 else if(b.id=='rs'){let j;try{j=JSON.parse($('#bk').value)}catch{}const ks=j?.app=='vision-guide'&&j.S?Object.keys(j.S).filter(k=>j.S[k]&&typeof j.S[k]=='object'&&(k=='cfg'||/^av-\d+$/.test(k)&&j.S[k].q&&/^\d{4}-\d\d-\d\d$/.test(j.S[k].d)||/^d-\d{4}-\d\d-\d\d$/.test(k))):[];if(!ks.length)return $('#bm').textContent='Esse texto não parece ser uma cópia do Vision Guide.';ks.forEach(k=>mud(k,x=>k[0]=='d'?{...x,done:{...x.done,...Object.fromEntries(Object.entries(j.S[k].done||{}).filter(([i,m])=>EX[i]&&+m).map(([i,m])=>[i,+m]))}}:k=='cfg'?{...x,...j.S[k]}:{d:j.S[k].d,q:Object.fromEntries(Object.entries(j.S[k].q).map(([i,v])=>[+i,+v])),a:+j.S[k].a||0,dir:+j.S[k].dir||0,esq:+j.S[k].esq||0}));draw();$('#bm').textContent='Dados restaurados.'}
 else if(b.id=='sv'){const f=PERG.length-Object.keys(draft.q).length;if(f)return $('#ae').textContent=`Faltam ${f} ${f==1?'resposta':'respostas'}. Toque na barra mesmo quando a nota for 0.`;const k='av-'+Date.now(),v={d:iso(),q:{...draft.q},a:+draft.a||0,dir:+draft.d||0,esq:+draft.e||0};mud(k,()=>v);draft={q:{}};go('prog')}});
const nota=t=>{const i=t.id.slice(1);draft.q[i]=+t.value;$('#o'+i).textContent=t.value};
addEventListener('input',e=>{const t=e.target;if(/^q\d/.test(t.id))nota(t)});
addEventListener('pointerup',e=>{const t=e.target;if(/^q\d/.test(t.id||''))setTimeout(()=>nota(t))});
addEventListener('change',e=>{const t=e.target;if(t.dataset.c)set(t.dataset.c,t.value.trim());else if(t.id=='voz')set('voz',t.checked);else if(/^n[ade]$/.test(t.id))draft[t.id[1]]=t.value});
addEventListener('keydown',e=>{if(e.key=='Escape'&&!$('#p').hidden)fecha()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&!R&&$('#p').hidden&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName))draw()});

/* ---------- sincronização por pessoa ---------- */
const liga=async()=>{const c=window.claude;if(!c?.use)return;const [d,u]=await Promise.all([c.use('db'),c.use('user')]);if(!d||!u)return;const id=await u.id();if(!id)return;db=d;base='data/users/'+id;
 db.collection(base).onSnapshot(s=>{if(s.metadata?.fromCache&&!ready)return;const n={};s.docs.forEach(x=>n[x.id]=JSON.parse(JSON.stringify(x.data())));
  if(!ready){const o=ops;ops=[];const loose=Object.keys(S).filter(k=>!(k in n));const old=S;S=n;loose.forEach(k=>S[k]=old[k]);const sujo=new Set(loose);o.forEach(([k,f])=>{if(!loose.includes(k)){S[k]=f(JSON.parse(JSON.stringify(S[k]||{})));sujo.add(k)}});ready=true;loc();sujo.forEach(push)}
  else{if(s.metadata?.hasPendingWrites||falhou)return;S={...S,...n};loc()}
  if($('#p').hidden&&view!='aval'&&!/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)){const y=scrollY;draw();scrollTo(0,y)}
 },()=>{falhou=true;aviso()})};
const start=d=>{if(d?.view){view=d.view;draft=d.draft||draft}$('#ti').innerHTML=eag;draw();liga().catch(()=>{})};
const h=window.claude?.hot;h?.snapshot?.(()=>({view,draft}));h?.ready?h.ready(start):start(h?.data);
}
