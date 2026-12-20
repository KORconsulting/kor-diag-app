/* KOR · consentimiento de cookies (kc.js) */
(function(){
  var h=document.createElement('div');
  h.innerHTML='<style>'+'#kc-banner{position:fixed;left:24px;bottom:24px;z-index:9999;width:calc(100% - 48px);max-width:420px;background:#FFFFFF;border-radius:20px;box-shadow:0 12px 40px rgba(0,0,0,.14);padding:26px 26px 22px;font-family:Aileron,system-ui,sans-serif;color:#111111;}\n#kc-banner[hidden],#kc-modal[hidden]{display:none;}\n#kc-banner h3{font-weight:600;font-size:20px;margin:0 0 10px;}\n#kc-banner p{font-weight:300;font-size:15px;line-height:1.55;color:#555;margin:0 0 10px;}\n#kc-banner .kc-links{font-size:14px;margin:0 0 18px;}\n#kc-banner a,#kc-modal a{color:#111111;}\n.kc-btns{display:flex;gap:10px;}\n.kc-btn{flex:1;border:1.5px solid #111111;background:#111111;color:#FFFFFF;border-radius:999px;padding:13px 14px;font:600 15px Aileron,system-ui,sans-serif;cursor:pointer;}\n.kc-btn.kc-alt{background:#FFFFFF;color:#111111;}\n#kc-modal{position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;padding:20px;font-family:Aileron,system-ui,sans-serif;}\n#kc-modal .kc-card{background:#FFFFFF;border-radius:20px;max-width:520px;width:100%;padding:30px;max-height:90vh;overflow:auto;color:#111111;}\n#kc-modal h3{font-weight:600;font-size:22px;margin:0 0 8px;}\n#kc-modal .kc-intro{font-weight:300;font-size:15px;line-height:1.5;color:#555;margin:0 0 6px;}\n.kc-row{border-top:1px solid #EAEAEA;padding:18px 0;display:flex;gap:16px;align-items:flex-start;justify-content:space-between;}\n.kc-row h4{margin:0 0 6px;font-weight:600;font-size:16px;}\n.kc-row p{margin:0;font-weight:300;font-size:14px;line-height:1.5;color:#555;}\n.kc-sw{position:relative;width:48px;height:28px;flex:none;}\n.kc-sw input{opacity:0;width:0;height:0;position:absolute;}\n.kc-sw span{position:absolute;inset:0;background:#D9D9D9;border-radius:999px;transition:.2s;cursor:pointer;}\n.kc-sw span::after{content:"";position:absolute;width:22px;height:22px;left:3px;top:3px;background:#FFFFFF;border-radius:50%;transition:.2s;}\n.kc-sw input:checked + span{background:#111111;}\n.kc-sw input:checked + span::after{transform:translateX(20px);}\n.kc-sw input:disabled + span{opacity:.5;cursor:not-allowed;}\n#kc-cfg-link{color:inherit;text-decoration:underline;text-underline-offset:4px;}\n@media (max-width:600px){#kc-banner{left:12px;right:12px;bottom:12px;width:auto;max-width:none;}}'+'</style>'+'<div id="kc-banner" role="dialog" aria-labelledby="kc-t" hidden>\n  <h3 id="kc-t">Tu privacidad importa.</h3>\n  <p>Utilizamos tecnologías necesarias para recordar tus preferencias y, con tu autorización, Microsoft Clarity para analizar la navegación y mejorar tu experiencia.</p>\n  <p>Puedes modificar tu decisión en cualquier momento.</p>\n  <div class="kc-btns">\n    <button class="kc-btn" id="kc-accept" type="button">Aceptar todas</button>\n    <button class="kc-btn kc-alt" id="kc-reject" type="button">Rechazar opcionales</button>\n  </div>\n  <p class="kc-links" style="margin-top:16px"><a href="#" id="kc-open">Configurar preferencias ↗</a> · <a href="politicas.html">Política de tratamiento de datos ↗</a></p>\n</div>\n<div id="kc-modal" role="dialog" aria-modal="true" aria-labelledby="kc-mt" hidden>\n  <div class="kc-card">\n    <h3 id="kc-mt">Preferencias de privacidad</h3>\n    <p class="kc-intro">Decide qué tecnologías autorizas durante tu navegación por somoskor.com.</p>\n    <div class="kc-row">\n      <div><h4>Tecnologías necesarias</h4><p>Permiten recordar tus preferencias de privacidad y garantizar las funciones esenciales del sitio web.</p></div>\n      <label class="kc-sw"><input type="checkbox" checked disabled><span></span></label>\n    </div>\n    <div class="kc-row">\n      <div><h4>Analítica — Microsoft Clarity</h4><p>Nos permite comprender cómo interactúas con nuestros contenidos mediante estadísticas, mapas de calor y reproducciones de sesiones.</p></div>\n      <label class="kc-sw"><input type="checkbox" id="kc-analytics"><span></span></label>\n    </div>\n    <div class="kc-btns" style="margin-top:14px"><button class="kc-btn" id="kc-save" type="button">Guardar preferencias</button></div>\n  </div>\n</div>';
  while(h.firstChild){document.body.appendChild(h.firstChild);}
  document.body.setAttribute('data-kc','1');
})();
(function(){
  var KEY='kor_consent', MAX=183*24*3600*1000, CLARITY_ID='xhyhwgsnk4';
  var NO_ANALYTICS=/taller\.html$/.test(location.pathname);
  var banner=document.getElementById('kc-banner'), modal=document.getElementById('kc-modal');
  var chk=document.getElementById('kc-analytics');
  function read(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&Date.now()-s.ts<MAX)return s;}catch(e){}return null;}
  function store(a){try{localStorage.setItem(KEY,JSON.stringify({analytics:!!a,ts:Date.now()}));}catch(e){}}
  function loadClarity(){
    if(NO_ANALYTICS||window.__korClarity)return;
    window.__korClarity=true;
    (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",CLARITY_ID);
  }
  function setAnalytics(a){
    if(a){loadClarity();window.clarity&&window.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:"granted"});}
    else if(window.clarity){window.clarity("consentv2",{ad_Storage:"denied",analytics_Storage:"denied"});}
  }
  function openModal(e){if(e)e.preventDefault();chk.checked=!!(read()&&read().analytics);modal.hidden=false;}
  function closeModal(){modal.hidden=true;}
  function dbg(){var s=read(),el=document.getElementById('kc-debug');if(!el){el=document.createElement('div');el.id='kc-debug';el.style.cssText='position:fixed;right:12px;bottom:12px;z-index:10001;background:#000;color:#fff;font:600 13px Aileron,system-ui,sans-serif;padding:8px 12px;border-radius:10px;';document.body.appendChild(el);}el.textContent='PRUEBA · Clarity: '+(window.__korClarity&&typeof window.clarity==='function'?'cargado':'no cargado')+' · consentimiento: '+(s?(s.analytics?'aceptado':'rechazado'):'sin decisión');}
  function decide(a){store(a);setAnalytics(a);banner.hidden=true;closeModal();dbg();}
  document.getElementById('kc-accept').onclick=function(){decide(true);};
  document.getElementById('kc-reject').onclick=function(){decide(false);};
  document.getElementById('kc-save').onclick=function(){decide(chk.checked);};
  document.getElementById('kc-open').onclick=openModal;
  modal.addEventListener('click',function(e){if(e.target===modal)closeModal();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal();});
  var footers=document.querySelectorAll('footer');
  if(footers.length){var f=footers[footers.length-1];var sep=document.createTextNode(' · ');var a=document.createElement('a');a.href='#';a.id='kc-cfg-link';a.textContent='Configurar cookies';a.onclick=openModal;f.appendChild(sep);f.appendChild(a);}
  var s=read();
  if(s){setAnalytics(s.analytics);}else{banner.hidden=false;}
  dbg();
})();
