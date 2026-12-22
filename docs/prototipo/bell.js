(function(){
var top=document.querySelector('.top');if(!top)return;
var me=top.querySelector('.me');
var N=[
 {t:'Revolut marcou uma entrevista com você',s:'Engineering Manager · quinta, 18 dez, 14h',h:'perfil.html#candidaturas',n:1},
 {t:'Marina Costa aceitou indicar você',s:'Agora ela aparece no seu perfil',h:'perfil.html#candidaturas',n:1},
 {t:'Pedro Santos avançou pra entrevista',s:'Sua indicação na iFood',h:'perfil.html#indicacoes',n:0}
];
var css=document.createElement('style');css.textContent='.bl{position:relative}.bl>button,.gr{width:36px;height:36px;border-radius:10px;display:grid;place-items:center;color:#60646c;background:none;border:0;cursor:pointer;text-decoration:none}.bl>button:hover,.gr:hover{background:#f3f3f7}.bl i{position:absolute;top:3px;right:3px;min-width:16px;height:16px;border-radius:8px;background:#ff3d00;color:#fff;font:600 10px/16px Inter,sans-serif;text-align:center;font-style:normal;padding:0 4px}.bd2{display:none;position:absolute;right:0;top:44px;width:340px;max-width:92vw;background:#fff;border-radius:12px;box-shadow:0 12px 40px rgba(21,25,30,.16);padding:8px;z-index:30}.bd2.on{display:block}.bd2 h5{margin:8px 10px 4px;font:12px "Space Mono",monospace;text-transform:uppercase;color:#8b8d98;font-weight:400}.bd2 a{display:block;padding:10px;border-radius:8px;text-decoration:none;color:#15191e;font-size:14px;line-height:1.35}.bd2 a:hover{background:#f3f3f7}.bd2 a small{display:block;color:#60646c;font-size:13px}.bd2 a.u b{font-weight:500}.bd2 a.u::before{content:"";display:inline-block;width:7px;height:7px;border-radius:50%;background:#ff3d00;margin-right:8px}.bd2 a:not(.u){padding-left:25px}@media(max-width:600px){.gr{display:none}}';
document.head.appendChild(css);
var w=document.createElement('div');w.className='bl';
w.innerHTML='<button aria-label="Notificações" aria-expanded="false"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 9a6 6 0 1112 0c0 5 2 6 2 6H4s2-1 2-6M10 19a2 2 0 004 0"/></svg><i>2</i></button><div class="bd2"><h5>Novidades</h5>'+N.map(function(x){return '<a class="'+(x.n?'u':'')+'" href="'+x.h+'"><b>'+x.t+'</b><small>'+x.s+'</small></a>'}).join('')+'<a href="configuracoes.html#notificacoes" style="color:#60646c;font-size:13px">Configurar avisos</a></div>';
var g=document.createElement('a');g.className='gr';g.href='configuracoes.html';g.setAttribute('aria-label','Configurações');g.innerHTML='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg>';
var ref=top.querySelector('.pb')||me;
if(ref){top.insertBefore(w,ref);top.insertBefore(g,ref)}else{top.appendChild(w);top.appendChild(g)}
var b=w.querySelector('button'),d=w.querySelector('.bd2');
b.addEventListener('click',function(e){e.stopPropagation();var o=d.classList.toggle('on');b.setAttribute('aria-expanded',o);if(o){var i=w.querySelector('i');if(i)i.remove()}});
document.addEventListener('click',function(e){if(!w.contains(e.target))d.classList.remove('on')});
})();
