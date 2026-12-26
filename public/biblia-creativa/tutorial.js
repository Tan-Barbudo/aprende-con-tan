/* Biblia Creativa IA — tutorial de primera entrada, versión 1. */
(() => {
  'use strict';
  const SEEN_KEY = 'bc-onboarding-v1-seen';
  const $ = selector => document.querySelector(selector);
  const layer = $('#onboarding');
  const card = layer.querySelector('.tour-card');
  const spotlight = layer.querySelector('.tour-spotlight');
  const progress = layer.querySelector('.tour-progress');
  const fill = $('#tour-progress-fill');
  const title = $('#tour-title');
  const desc = $('#tour-description');
  const counter = $('#tour-counter');
  const next = $('#tour-next');
  const prev = $('#tour-prev');
  const skip = $('#tour-skip');
  const close = $('#tour-close');
  const builder = $('#builder');
  const background = [$('.header'), $('main'), builder];
  let running = false, current = 0, saved = null, target = null;
  let frame = 0;
  const steps = [
    {title:'¡Bienvenido a Biblia Creativa IA!', description:'Aprende a utilizar los 60 comandos para preparar recursos bíblicos. Te mostraremos un ejemplo sin enviar nada a ChatGPT ni guardar datos.', setup:()=>{}, target:null},
    {title:'Elige qué vas a crear', description:'Desde Inicio puedes explorar las categorías o abrir toda la biblioteca de comandos. Hay herramientas para estudio bíblico, clases, evangelismo, juegos y mucho más.', setup:()=>go('inicio'), target:()=>$('.hero-copy .btn')},
    {title:'Busca un comando', description:'Filtra por categorías o escribe el nombre de la herramienta que necesitas. Por ejemplo, busca /clase para preparar una clase bíblica.', setup:()=>showCatalog(''), target:()=>$('#search')},
    {title:'Abre una herramienta', description:'Cada tarjeta explica qué puede hacer el comando. Pulsa «Usar comando» para configurar el recurso. Veamos un ejemplo de /clase.', setup:()=>showCatalog('/clase'), target:()=>$('#command-grid .cmd')},
    {title:'Personaliza el recurso', description:'Escribe un pasaje o tema y selecciona la edad, duración, formato e idioma. Aquí usamos Mateo 26 como ejemplo. Puedes añadir materiales o instrucciones adicionales.', setup:()=>showDemo(), target:()=>$('#passage')},
    {title:'Revisa la instrucción', description:'La aplicación prepara un prompt completo con los parámetros y criterios de calidad. Puedes leerlo antes de copiarlo. El ejemplo no genera ni consume recursos de IA.', setup:()=>showDemo(), target:()=>$('#prompt-preview')},
    {title:'Copia y abre ChatGPT', description:'Usa «Copiar y abrir ChatGPT» y pega el prompt en tu chat. Si quieres usar una foto de la Biblia, adjúntala allí. Durante el tutorial no se abrirá ni se copiará nada automáticamente.', setup:()=>showDemo(), target:()=>$('#open-chat')},
    {title:'Configura tu propio proyecto', description:'En «Configura tu ChatGPT» puedes copiar el prompt maestro, descargar el documento de los 60 comandos y seguir el tutorial para añadirlo a un proyecto de ChatGPT.', setup:()=>go('tutorial'), target:()=>$('#copy-master')},
    {title:'Guarda y vuelve a usar', description:'Marca herramientas como favoritas con la estrella. Guarda los prompts desde el generador y encuéntralos en «Mis recursos». Todo se guarda únicamente en este navegador.', setup:()=>go('mis-recursos'), target:()=>$('#favorites-list').closest('.panel')},
    {title:'¡Ya estás listo!', description:'Empieza con el comando que necesites. Revisa siempre los resultados antes de compartirlos o enseñar. Si deseas repasar, puedes volver al tutorial desde el menú superior.', setup:()=>showCatalog(''), target:null}
  ];
  function closeDemo() {
    if (builder.classList.contains('tour-demo')) {
      if (builder.open) builder.close();
      builder.classList.remove('tour-demo');
    }
  }
  function go(page) { closeDemo(); window.history.replaceState(null,'','#'+page); nav(page); }
  function showCatalog(search) {
    closeDemo(); category='all'; onlyFav=false; $('#search').value=search; go('comandos');
  }
  function showDemo() {
    showCatalog('/clase');
    openBuilder('clase',true);
    $('#passage').value='Mateo 26';
    $('#age').value='6 a 9 años';
    $('#duration').value='30 min';
    $('#format').value='A4 vertical';
    updatePrompt();
  }
  function resetPlacement() {
    card.style.top=''; card.style.bottom=''; card.style.left=''; card.style.right=''; card.style.transform='';
    card.classList.remove('tour-center');
  }
  function showCentered() {
    resetPlacement(); layer.classList.remove('has-target'); card.classList.add('tour-center');
  }
  function positionCard() {
    if (!running) return;
    if (!target || !target.isConnected || !target.getClientRects().length) {showCentered();return;}
    const w=window.innerWidth,h=window.innerHeight, pad=10;
    const r=target.getBoundingClientRect();
    const x=Math.max(4,r.left-6), y=Math.max(4,r.top-6), right=Math.min(w-4,r.right+6), bottom=Math.min(h-4,r.bottom+6);
    if(right<=x||bottom<=y){showCentered();return;}
    layer.classList.add('has-target');
    Object.assign(spotlight.style,{left:x+'px',top:y+'px',width:(right-x)+'px',height:(bottom-y)+'px'});
    resetPlacement();
    const cr=card.getBoundingClientRect();
    const cw=cr.width,ch=cr.height;
    const clamp=(n,min,max)=>Math.max(min,Math.min(n,Math.max(min,max)));
    const midX=clamp((x+right-cw)/2,pad,w-cw-pad);
    // Prefer a side or the area above/below the spotlight, never hide the highlighted control when space allows.
    if(w>=800 && w-right>=cw+2*pad){card.style.left=(right+pad)+'px';card.style.top=clamp(y,pad,h-ch-pad)+'px';}
    else if(w>=800 && x>=cw+2*pad){card.style.left=(x-cw-pad)+'px';card.style.top=clamp(y,pad,h-ch-pad)+'px';}
    else if(h-bottom>=ch+pad){card.style.left=midX+'px';card.style.top=(bottom+pad)+'px';}
    else if(y>=ch+pad){card.style.left=midX+'px';card.style.top=(y-ch-pad)+'px';}
    else if(y>=h-bottom){card.style.left=midX+'px';card.style.top=pad+'px';}
    else{card.style.left=midX+'px';card.style.bottom=pad+'px';}
  }
  function scheduleLayout(scroll=false) {
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{
      if(!running)return;
      if(scroll&&target)target.scrollIntoView({block:'center',inline:'nearest',behavior:'instant'});
      frame=requestAnimationFrame(positionCard);
    });
  }
  function showStep(n) {
    current=Math.min(steps.length-1,Math.max(0,n));
    const step=steps[current];
    step.setup();
    // A modal is never opened while running the tutorial. The illustrative form stays inert.
    background.forEach(element=>{element.inert=true});
    target=step.target?step.target():null;
    title.textContent=step.title;desc.textContent=step.description;
    counter.textContent='Tutorial de uso · '+(current+1)+' de '+steps.length;
    progress.setAttribute('aria-valuemax',String(steps.length));
    progress.setAttribute('aria-valuenow',String(current+1));
    fill.style.width=((current+1)/steps.length*100)+'%';
    prev.hidden=current===0;
    skip.hidden=current===steps.length-1;
    next.textContent=current===0?'Comenzar':current===steps.length-1?'Empezar a crear':'Siguiente';
    card.scrollTop=0;
    showCentered();
    title.focus({preventScroll:true});
    scheduleLayout(true);
  }
  function start() {
    if(running||builder.open)return;
    saved={page:$('.page.active')?.id||'inicio',category,onlyFav,search:$('#search').value,focus:document.activeElement,scroll:window.scrollY,selected,overflow:document.body.style.overflow,backgroundInert:background.map(e=>e.inert)};
    running=true;layer.hidden=false;document.body.style.overflow='hidden';
    background.forEach(e=>{e.inert=true});showStep(0);
  }
  function finish(completed=false) {
    if(!running)return;
    const previous=saved;running=false;cancelAnimationFrame(frame);
    closeDemo();
    background.forEach((e,i)=>{e.inert=previous.backgroundInert[i]});
    document.body.style.overflow=previous.overflow;
    layer.hidden=true;layer.classList.remove('has-target');target=null;
    // Omitir y completar son decisiones explícitas; después solo se reabre a petición.
    try{localStorage.setItem(SEEN_KEY,'1')}catch{}
    selected=previous.selected;
    if(completed){category='all';onlyFav=false;$('#search').value='';go('comandos');$('#search').focus();}
    else {category=previous.category;onlyFav=previous.onlyFav;$('#search').value=previous.search;go(previous.page);requestAnimationFrame(()=>{if(running)return;window.scrollTo({top:previous.scroll,behavior:'instant'});if(previous.focus instanceof HTMLElement&&previous.focus.isConnected)previous.focus.focus({preventScroll:true});});}
    saved=null;
  }
  next.addEventListener('click',()=>current===steps.length-1?finish(true):showStep(current+1));
  prev.addEventListener('click',()=>showStep(current-1));
  skip.addEventListener('click',()=>finish(false));
  close.addEventListener('click',()=>finish(false));
  $('#start-tour').addEventListener('click',start);
  $('#footer-tour').addEventListener('click',start);
  window.addEventListener('resize',()=>scheduleLayout(false),{passive:true});
  window.addEventListener('scroll',()=>scheduleLayout(false),{passive:true,capture:true});
  document.addEventListener('keydown',e=>{
    if(!running)return;
    if(e.key==='Escape'){e.preventDefault();finish(false);return;}
    if(e.key!=='Tab')return;
    const controls=[...card.querySelectorAll('button:not([hidden]):not([disabled])')];
    if(!controls.length)return;
    const first=controls[0],last=controls[controls.length-1],active=document.activeElement;
    if(e.shiftKey&&(active===first||!controls.includes(active))){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&(active===last||!controls.includes(active))){e.preventDefault();first.focus();}
  });
  let seen=false;try{seen=localStorage.getItem(SEEN_KEY)==='1'}catch{}
  if(!seen)requestAnimationFrame(start);
})();
