// Abby豬小妹水果攤：畫面。訂單、算錢、認人都在後端，這裡傳什麼後端都會再檢查一次。
(() => {
if(location.hostname==='strifeazran.github.io'){location.replace('https://abby-fruit.pages.dev/'+location.pathname.replace(/^\/fruit\/?/,'').replace(/index\.html$/,'')+location.search+location.hash);return}
const API='https://script.google.com/macros/s/AKfycbxQCIh-vUWxSTrZbwZ3_545d1Ea1K2Cz3ULlsWPlwUaFC8SeZNVnSectsP0qQthwEdx/exec';
const ROOT=new URL('.',document.currentScript.src).href,ADMIN=document.documentElement.dataset.page==='m';
const IMG=Object.fromEntries(["guava", "navel", "aomori", "pine", "pear", "avo", "melon", "abiu", "wax", "envy", "hero", "persim", "mandy", "pitaya", "meiren", "papaya", "grape", "tomato"].map(k=>[k,ROOT+'img/'+k+'.jpg']));
const KEY='fruit_session',mem={get(){try{return localStorage.getItem(KEY)||''}catch(e){return''}},set(v){try{v?localStorage.setItem(KEY,v):localStorage.removeItem(KEY)}catch(e){}}};
const TEST=!ADMIN&&new URLSearchParams(location.search).get('test')==='1';
const api=async q=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),40000);try{const r=await fetch(API,{method:'POST',body:JSON.stringify({...q,w:location.hostname}),credentials:'omit',signal:c.signal});return await r.json()}catch(e){return null}finally{clearTimeout(t)}};
let BOOT={};
const $=i=>document.getElementById(i),esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';'),money=n=>'$'+Number(n||0).toLocaleString('en-US');
const amt=x=>x.dn>1&&x.dp?Math.floor(x.q/x.dn)*x.dp+x.q%x.dn*x.p:x.p*x.q,sum=l=>l.reduce((a,x)=>a+amt(x),0);
const TN=[[/酪梨/i,"avo"],[/鳳梨釋迦|釋迦/i,"sugar"],[/鳳梨/i,"pine"],[/西洋梨|啤梨|葫蘆梨/i,"wpear"],[/梨/i,"pear"],[/葡萄柚/i,"grapefruit"],[/名月|青蘋果|黃蘋果|金蘋果|王林|青森.*黃/i,"appley"],[/蘋果/i,"apple"],[/蓮霧/i,"wax"],[/番茄|蕃茄/i,"tomato"],[/番石榴|芭樂|拔辣|珍珠拔/i,"guava"],[/石榴/i,"pome"],[/美人柑/i,"meiren"],[/臍丁|香吉士|臍橙/i,"navel"],[/柳丁|橙/i,"orange"],[/柚/i,"pomelo"],[/檸檬|萊姆/i,"lemon"],[/柑|橘|金桔/i,"mandarin"],[/紅心奇異果|紅奇異果|RED ?KIWI/i,"kiwir"],[/奇異果|獼猴桃|KIWI/i,"kiwi"],[/黃金果/i,"abiu"],[/百香果/i,"passion"],[/哈密瓜|洋香瓜|網紋/i,"cant"],[/西瓜|小玉/i,"watermelon"],[/木瓜/i,"papaya"],[/甜瓜|香瓜|美濃瓜/i,"melon"],[/火龍果/i,"pitaya"],[/櫻桃|車厘子/i,"cherry"],[/楊桃/i,"star"],[/水蜜桃|甜桃|桃/i,"peach"],[/李/i,"plum"],[/柿/i,"persim"],[/棗/i,"jujube"],[/枇杷/i,"loquat"],[/榴槤/i,"durian"],[/山竹/i,"mangos"],[/椰子/i,"coco"],[/龍眼/i,"longan"],[/荔枝/i,"lychee"],[/芒果/i,"mango"],[/香蕉|芭蕉/i,"banana"],[/藍莓/i,"blue"],[/草莓/i,"straw"],[/覆盆|黑莓|桑葚|桑椹/i,"rasp"],[/巨峰|紫葡萄|黑葡萄|紅葡萄|貓眼|無籽紅/i,"grapep"],[/葡萄|麝香/i,"grape"]],tn=n=>(TN.find(t=>t[0].test(n))||[0,"any"])[1];
const WEB=ROOT+'img/';
const pic=i=>{const v=i.img||'',d=/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v)?v:/^web:[a-z0-9-]{1,40}$/.test(v)?WEB+v.slice(4)+'.jpg':IMG[v];return d?`<img class="pic" src="${d}" data-t="${tn(i.n)}" alt="">`:`<img class="pic" src="${ROOT}img/t-${tn(i.n)}.svg" alt="">`};
document.addEventListener('error',e=>{const m=e.target;if(m.dataset&&m.dataset.t){m.src=ROOT+'img/t-'+m.dataset.t+'.svg';m.removeAttribute('data-t')}},true);
const price=i=>!i.p?`<div class="pr"><small>${i.k==='ask'?'價格問店裡':'依現場實價'}</small></div>`:`<div class="pr">${money(i.p)} <small>／${esc(i.u)}</small></div>${i.dn>1&&i.dp?`<div class="deal">滿 ${i.dn} 份 ${money(i.dp)}</div>`:''}`;
const loose=u=>/斤$/.test(u)&&!/公斤$/.test(u);
const GP=[['全部'],['蘋果和梨',/蘋果|雪梨|水梨|^梨/],['柑橘',/柑|橘|橙|臍丁|柳丁|柚|檸檬/],['小顆的',/莓|葡萄|櫻桃|番茄|金桔/],['其他',/./]],gOf=n=>GP.findIndex((g,i)=>i&&g[1].test(n));
let busy=false;
const Q={placeOrder:o=>({f:'order',o,...(TEST?{t:mem.get()}:{})}),mData:t=>({f:'mdata',t}),mDo:(t,op,a)=>({f:'mdo',t,op,a})};
const call=async(fn,...a)=>{if(busy)return null;busy=true;document.body.classList.add('busy');const r=await api(Q[fn](...a));busy=false;document.body.classList.remove('busy');return r||{err:'沒連上，請再試一次。'}};
const uuid=()=>{const b=crypto.getRandomValues(new Uint8Array(16));return[...b].map(x=>x.toString(16).padStart(2,'0')).join('')};
const say=(id,t)=>{const e=$(id);if(e)e.textContent=t||''};

/* ---------- 客人頁 ---------- */
const shop=()=>{
 const PAY=['現金','LINE Pay','轉帳'];let D=BOOT.data,cart={},step='browse',gp=0,how=0,day=0,slot=0,pay=0,rid=uuid(),done=null;
 $('app').innerHTML=`<div class="testbar" id="tb" hidden><div class="w">測試中：只有你看得到這條，你送的單號會有 T。</div></div>
 <div id="browse"><div class="hero"><div class="w"><div class="sign"><h1>今天有什麼</h1></div><p>Abby豬小妹水果攤。在這裡訂，來店裡拿或送到家。現金、LINE Pay、轉帳都可以。</p></div></div>
 <div class="w"><p class="closed" id="shut" hidden></p><p class="closed nx" id="nxday" hidden></p><div id="lists"></div><div style="height:28px"></div></div>
 <div class="cart" id="cart" hidden><div class="w"><button class="go" id="next" type="button"><span id="cn"></span><span>去填資料</span></button></div></div></div>
 <div id="fill" hidden><div class="w"><form id="f" novalidate><button type="button" id="back" style="margin-top:16px">回去再選</button>
 <h2 id="fh" tabindex="-1">你訂的水果</h2><ul class="sum" id="sum"></ul><div id="tots"></div>
 <fieldset><legend>怎麼拿</legend><div class="ch two" id="how"></div></fieldset><p id="whenline" style="margin-top:10px;font-weight:700"></p><p class="mute" id="tipline"></p>
 <div id="sendbox" hidden><label for="toaddr">送到哪裡</label><input id="toaddr" autocomplete="street-address" maxlength="80" placeholder="例如：板橋區某某路 1 號 2 樓"><p class="mute" id="tonote" style="margin-top:6px"></p></div>
 <fieldset id="daybox"><legend>哪一天</legend><div class="ch" id="days"></div></fieldset>
 <fieldset id="slotbox"><legend>大概什麼時候來拿</legend><div class="ch" id="slots"></div></fieldset>
 <fieldset><legend>怎麼付</legend><div class="ch" id="pay"></div></fieldset><p class="mute" id="paynote" style="margin-top:6px"></p>
 <label for="nm">怎麼稱呼</label><input id="nm" autocomplete="name" maxlength="20" placeholder="例如：王小姐">
 <label for="ph">手機</label><input id="ph" type="tel" inputmode="numeric" autocomplete="tel" maxlength="14" placeholder="09 開頭，共 10 碼">
 <p class="mute" id="after" style="margin-top:18px"></p><p class="mute" style="margin-top:6px">稱呼、手機和地址只用來處理這張單。</p>
 <p class="err" id="err" role="alert"></p><button class="go wide" type="submit" id="send">送出訂單</button><div style="height:28px"></div></form></div></div>
 <div id="ok" hidden><div class="w"><div class="done" id="okb"></div></div></div>`;
 const it=id=>D.items.find(i=>i.id===id),open=()=>!D.closed||D.test;
 const lines=()=>D.items.filter(i=>cart[i.id]).map(i=>({id:i.id,n:i.n,u:i.u,p:i.p,dn:i.dn,dp:i.dp,q:cart[i.id]}));
 const feeOf=t=>D.deliver.free&&t>=D.deliver.free?0:D.deliver.fee;
 const days=()=>D.when[how].days,cur=()=>days()[day]||days()[0]||{t:''},left=i=>i.k!=='sell'?0:cur().now?i.s:i.nx[cur().d]||0;
 const clamp=()=>{let cutd=false;for(const id in cart){const i=it(id),q=i&&open()?Math.min(cart[id],left(i)):0;if(q<cart[id])cutd=true;if(q>0)cart[id]=q;else delete cart[id]}return cutd};
 const row=i=>{const q=cart[i.id]||0,s=left(i),c=s>0;
  const r=i.k!=='sell'?`<span class="tag">${i.k==='ask'?'還不能訂':loose(i.u)?'現場秤':'現場買'}</span>`:!c?`<span class="tag">${cur().now?'賣完了':'訂完了'}</span>`:!open()?'<span class="tag">還不能訂</span>':`<div class="st">${q?`<button type="button" data-a="dec" data-id="${esc(i.id)}" aria-label="${esc(i.n)}少一份">−</button><b>${q}</b>`:''}<button type="button" class="go" data-a="inc" data-id="${esc(i.id)}" aria-label="${esc(i.n)}加一份" ${q>=s?'disabled':''}>＋</button></div>`;
  return`<li class="it g${gOf(i.n)} ${q?'on':''} ${i.k==='sell'&&!c?'out':''}">${pic(i)}<div><h3>${esc(i.n)}</h3>${price(i)}${c&&!D.free?`<div class="mute ${s<3?'few':''}">${cur().now?'剩':'還能訂'} ${s} 份</div>`:''}</div>${r}</li>`};
 const sec=(k,h,p)=>{const l=D.items.filter(i=>i.k===k&&(!gp||gOf(i.n)===gp));return l.length?`<h2>${h}</h2><p class="mute">${p}</p><ul class="grid">${l.map(row).join('')}</ul>`:''};
 const radios=(id,list,v)=>{$(id).innerHTML=list.map((t,i)=>`<label><input type="radio" name="${id}" value="${i}" ${v===i?'checked':''} ${t.off?'disabled':''}><span>${esc(t.t||t)}</span></label>`).join('')};
 const draw=()=>{const a=document.activeElement,key=a&&a.dataset&&a.dataset.a?[a.dataset.a,a.dataset.id]:null;
  const dv=D.deliver,dOpen=dv.open||D.test;if(!dOpen)how=0;if(!days()[day])day=0;const c=cur();if(clamp()&&step==='fill')say('err',D.free?'有幾樣現在不能訂，已經幫你拿掉，請看一下。':'有幾樣份數不夠，已經幫你改了，請看一下。');
  const SL=c.now?D.slots:D.slots2;if(!SL[slot])slot=0;const L=lines(),n=L.reduce((s,x)=>s+x.q,0),T=sum(L);if(!n&&step==='fill')step='browse';
  $('tb').hidden=!D.test;$('shut').hidden=!D.closed;say('shut',D.closed);$('nxday').hidden=!!c.now;say('nxday',`${D.off?'今天休息':'今天結單了'}，現在訂的是${c.t}${how?'送':(SL.length<2?SL[0]:'')+'來拿'}。${!how&&dOpen&&(D.when[1].days[0]||{}).now?`外送在 ${D.when[1].cut} 前訂，今天還能送。`:''}`);
  $('lists').innerHTML=`<div class="gp" role="group" aria-label="挑種類">${GP.map((g,x)=>!x||D.items.some(i=>gOf(i.n)===x)?`<button type="button" data-a="gp" data-id="${x}" aria-pressed="${gp===x}">${g[0]}</button>`:'').join('')}</div>`+sec('sell',c.now?'今天可以訂':'可以先訂',c.now?'按＋加一份，價格照店裡的牌子。':'按＋加一份。當天沒進到貨，店裡會打電話跟你說。')+sec('here','到店現場買',`這幾樣${D.items.some(i=>i.k==='here'&&loose(i.u))?'要過磅，或':''}照當天的價格，要到店裡買。`)+sec('ask','價格問店裡','價格還沒放上來，還不能訂。');
  $('cart').hidden=!n;say('cn',`${n} 份，${money(T)}`);for(const s of['browse','fill','ok'])$(s).hidden=step!==s;
  $('sum').innerHTML=L.map(x=>`<li><span>${esc(x.n)}（${esc(x.u)}）×${x.q}</span><b>${money(amt(x))}</b></li>`).join('');
  const fee=feeOf(T);$('tots').innerHTML=(how?`<div class="tot" style="padding-bottom:0"><span>外送費</span><span>${fee===null?'待定':fee?money(fee):'免運'}</span></div>`:'')+`<div class="tot"><span>${how?'送到再付':'到店再付'}</span><span class="pr">${money(T+(how&&fee||0))}</span></div>`+(how&&fee&&dv.free?`<p class="mute">再買 ${money(dv.free-T)} 就免運。</p>`:'');
  radios('how',[{t:'來店裡拿'},{t:dOpen?'外送到家':'外送（還沒開放）',off:!dOpen}],how);radios('days',days(),day);radios('slots',SL,slot);radios('pay',PAY,pay);say('paynote',`${how?'水果送到':'到店裡拿'}的時候再付，現在不用付。`);
  $('daybox').hidden=days().length<2;$('slotbox').hidden=!!how||SL.length<2;say('whenline',how?`${c.t}送${dv.by?`，${dv.by} 前送到`:''}。`:`${c.t}${SL.length<2?SL[0]:''}來拿。`);say('tipline',how?'':D.tip);$('sendbox').hidden=!how;
  say('tonote',[dv.area&&`送${dv.area}，太遠的話店裡會打電話跟你說。`,dv.free&&`滿 ${money(dv.free)} 免運${dv.fee?`，沒滿收 ${money(dv.fee)}`:''}。`,D.when[1].cut&&`${D.when[1].cut} 前訂當天送，過了就下一個營業日送。`].filter(Boolean).join(''));say('after',D.after);
  if(done)$('okb').innerHTML=`<div class="sign hand">訂好了</div><h2 tabindex="-1" id="okh" style="margin-top:8px">${esc(done.day)} ${esc(done.slot)}${done.how?'送到':'來拿'}</h2><p>單號 <b>${esc(done.no)}</b>。${done.how?`送到 ${esc(done.ad)}。`:`到店跟老闆說「${esc(done.name)}」就可以。`}可以截圖留著。</p>${done.how||!D.tip?'':`<p class="mute" style="margin-top:6px">${esc(D.tip)}</p>`}<ul class="sum" style="margin-top:14px">${done.lines.map(x=>`<li><span>${esc(x.n)}（${esc(x.u)}）×${x.q}</span><b>${money(amt(x))}</b></li>`).join('')}${done.how?`<li><span>外送費</span><b>${done.fee===null?'待定':done.fee?money(done.fee):'免運'}</b></li>`:''}</ul><div class="tot"><span>${done.how?'送到再付':'到店再付'}${done.pay?`<small class="mute" style="display:block;font-weight:500">${esc(done.pay)}</small>`:''}</span><span class="pr">${money(done.tot)}</span></div><button class="wide" type="button" data-a="again">再訂一張</button>`;
  if(key){const el=[...document.querySelectorAll(`[data-a="${key[0]}"]`)].find(e=>e.dataset.id===key[1]&&!e.disabled)||[...document.querySelectorAll('[data-a=inc]')].find(e=>e.dataset.id===key[1]);el&&el.focus({preventScroll:true})}};
 $('app').addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(!b)return;const id=b.dataset.id,i=id&&it(id);if(b.dataset.a==='inc'&&i&&(cart[id]||0)<left(i))cart[id]=(cart[id]||0)+1;if(b.dataset.a==='dec')cart[id]=(cart[id]||0)-1;if(b.dataset.a==='gp'){gp=+id;draw();const y=$('lists').offsetTop;if(scrollY>y)scrollTo(0,y);return}if(b.dataset.a==='again'){done=null;step='browse';gp=0;scrollTo(0,0)}draw()});
 $('next').onclick=()=>{step='fill';say('err','');draw();scrollTo(0,0);$('fh').focus({preventScroll:true})};$('back').onclick=()=>{step='browse';draw();scrollTo(0,0)};
 $('how').onchange=e=>{how=+e.target.value;day=slot=0;say('err','');draw()};$('days').onchange=e=>{day=+e.target.value;slot=0;say('err','');draw()};$('slots').onchange=e=>slot=+e.target.value;$('pay').onchange=e=>pay=+e.target.value;
 $('f').onsubmit=async e=>{e.preventDefault();const L=lines(),T=sum(L),name=$('nm').value.trim(),ph=$('ph').value.replace(/\D/g,''),ad=$('toaddr').value.trim(),dv=D.deliver;
  const bad=(t,id)=>{say('err',t);id&&$(id).focus()};
  if(how&&ad.length<5)return bad('請填要送到哪裡。','toaddr');if(!name)return bad('請填怎麼稱呼。','nm');if(!/^09\d{8}$/.test(ph))return bad('手機要 09 開頭，共 10 碼。','ph');
  say('err','');say('send','送出中…');const r=await call('placeOrder',{rid,how,d:cur().d,slot,st:how?'':(cur().now?D.slots:D.slots2)[slot],pay:PAY[pay],name,ph,ad,sum:T,fee:how&&feeOf(T)||0,lines:L.map(x=>({id:x.id,q:x.q,u:x.u}))});say('send','送出訂單');if(!r)return;
  if(r.data)D=r.data,D.test=D.test||TEST&&!!BOOT.data.test;if(r.ok){done=r.ok;cart={};rid=uuid();step='ok';draw();scrollTo(0,0);$('okh').focus({preventScroll:true})}else{draw();step==='fill'?bad(r.err):(say('shut',r.err),$('shut').hidden=false)}};
 draw();
};

/* ---------- 管理頁 ---------- */
const manage=()=>{
 let D=BOOT.data,tab='o',note='',ou='',en=null,dl='',gone=null,oo=false;const UN=[...new Set(['盒','公斤','斤','顆','串','包',...D.items.map(i=>(/^\d+ (.+)$/.exec(i.u)||[])[1]).filter(Boolean)])];const T=BOOT.token;
 $('app').innerHTML=`<div class="top"><div class="w"><b class="hand" style="font-size:22px">水果攤管理</b><button type="button" data-a="re">更新</button></div></div>
 <div class="w mgr"><div class="seg"><button type="button" data-a="tab" data-id="o" id="to"></button><button type="button" data-a="tab" data-id="i" id="ti">今天賣什麼</button></div>
 <p class="mute" id="mn" role="status" style="min-height:24px;margin-top:10px"></p><div id="po"></div><div id="pi" hidden>
 <button class="go wide" type="button" data-a="same">照昨天的上架</button><p class="mute" style="margin-top:6px">賣完的按一下就關，客人那頁馬上跟著變。價格清空，客人就要到店裡買。</p><ul class="grid" id="ml"></ul>
 <details id="dd"><summary>加一樣新的</summary><form id="af" novalidate style="margin:0"><label for="an">叫什麼</label><input id="an" maxlength="20" placeholder="例如：香蕉"><label for="ap">多少錢</label><input id="ap" inputmode="numeric" maxlength="5">
 <label for="au">怎麼算</label><select id="au"><option>1 顆</option><option>2 顆</option><option>3 顆</option><option>1 盒</option><option>1 公斤</option><option>1 串</option><option>1 包</option><option>1 袋</option><option>1 隻</option><option value="1 斤">1 斤（只能現場買）</option></select>
 <label for="aq" id="aql">有幾份</label><input id="aq" inputmode="numeric" maxlength="3" value="5"><label for="ai">照片（可以不放）</label><input id="ai" type="file" accept="image/*"><p class="err" id="ae" role="alert"></p><button class="go wide" type="submit">放上去</button></form></details></div><div style="height:48px"></div></div>`;
 const unit=i=>{const m=/^(\d+) (.+)$/.exec(i.u)||[0,1,i.u],q=+m[1],b=(w,n,t,c)=>`<button type="button" class="${c||''}" data-a="unit" data-id="${esc(i.id)}" data-w="${esc(w)}" data-q="${n}"`+(t?` aria-label="${t}">`:'>');
  return`<div class="up"><p role="status">${note?esc(note):'一份怎麼算？按了就存。'}</p><div class="ug">${UN.map(w=>b(w,w===m[2]?q:1,'',w===m[2]?'on':'')+`${esc(w)}</button>`).join('')}</div>
  <div class="uq"><span>一份有幾${esc(m[2])}</span>${q>1?b(m[2],q-1,'少一個')+'−</button>':'<button type="button" disabled aria-label="少一個">−</button>'}<b>${q}</b>${b(m[2],q+1,'多一個')}＋</button></div><button type="button" class="go wide" data-a="un" data-id="${esc(i.id)}">好了</button></div>`};
 const nameBox=i=>`<form class="up nf" data-id="${esc(i.id)}" novalidate><label for="nn">${note?esc(note):'改品名，打好按「存」'}</label><input id="nn" maxlength="20" value="${esc(en.v)}" autocomplete="off" enterkeyhint="done"><div class="ch two"><button type="submit" class="go">存</button><button type="button" data-a="en" data-id="${esc(i.id)}">不改</button></div><span class="mute">只改名字，價格、單位和照片都不變。換成別種水果，請用下面的「加一樣新的」。</span></form>`;
 const card=o=>{const w=o.st==='待取'||o.st==='待送',dv=o.how==='外送',k=`data-no="${esc(o.no)}" data-at="${esc(o.at)}"`;
   return`<div class="card"><h3>${dv?'外送':'來拿'}，${esc(o.day)} ${esc(o.slot)}，${esc(o.name)}　${money(o.tot)}${o.fee==='待定'?'＋外送費':''}${o.pay?`，${esc(o.pay)}`:''}</h3>${dv?`<p>送到：${esc(o.ad)}</p>`:''}<p>${esc(o.txt)}</p><p class="mute">${esc(o.no)}，${esc(o.at.slice(5,16))} 下單，<a class="call" href="tel:${esc(o.ph)}">${esc(o.ph)}</a></p><div class="act">${w?`<button type="button" class="go" data-a="order" data-id="done" ${k}>${dv?'送到了':'拿走了'}</button>${dv||o.held?'':`<button type="button" data-a="order" data-id="hold" ${k}>再留一天</button>`}<button type="button" data-a="order" data-id="back" ${k}>退回去賣</button>${o.held?'<span class="tag" style="align-self:center">已多留一天</span>':''}`:`<span class="tag" style="align-self:center">${esc(o.st)}</span><button type="button" data-a="order" data-id="undo" ${k}>按錯了，改回來</button>`}${!o.past?'':dl===o.no+o.at?`<button type="button" class="del" data-a="order" data-id="del" ${k}>確定刪除</button><button type="button" data-a="dl">不刪</button>`:`<button type="button" class="dq" data-a="dl" ${k}>刪除</button>`}</div></div>`};
 const draw=()=>{const open=D.orders.filter(o=>o.st==='待取'||o.st==='待送').length;say('to',`訂單（${open} 張還沒好）`);$('to').setAttribute('aria-pressed',tab==='o');$('ti').setAttribute('aria-pressed',tab==='i');$('po').hidden=tab!=='o';$('pi').hidden=tab!=='i';say('mn',note||`${D.at} 更新的`);
  $('po').innerHTML=(D.warn?`<p class="closed" style="margin-top:4px">${esc(D.warn)}</p>`:'')+(D.shop.closed?`<p class="closed" style="margin-top:4px">客人那頁現在寫：${esc(D.shop.closed)}</p>`:'')+(D.keep.length?`<div class="closed nx">${D.keep.map(k=>`<p>${esc(k.t)}${D.shop.free?'總共要準備':'要先留'}：${esc(k.x)}</p>`).join('')}</div>`:'')+(gone?`<div class="closed nx"><p>${esc(gone.no)} 刪掉了。</p><button type="button" style="margin-top:10px;background:var(--bg);color:var(--ink)" data-a="order" data-id="undel" data-no="${esc(gone.no)}" data-at="${esc(gone.at)}">按錯了，放回來</button></div>`:'')+(D.orders.length?D.orders.map(card).join(''):'<p style="padding-block:24px">今天還沒有單。</p>')+((D.old||[]).length?`<details id="od" ${oo?'open':''}><summary>以前的單（${D.oldn} 張）</summary>${D.old.map(card).join('')}${D.oldn>D.old.length?'<p class="mute">先列最近 100 張，刪掉就會看到更早的。</p>':''}</details>`:'');
  $('aq').hidden=$('aql').hidden=!!D.shop.free;
  const bare=i=>!i.p&&i.st!=='賣完',nb=D.items.filter(bare),hd=t=>`<li class="hd">${t}</li>`,item=i=>{const here=i.st==='現場買',on=i.st==='賣'&&(D.shop.free||i.s>0);return`<li class="it ${bare(i)?'np':!here&&!on?'out':''}">${pic(i)}<div><h3><button type="button" class="nm" data-a="en" data-id="${esc(i.id)}" aria-expanded="${!!en&&en.id===i.id}" aria-label="${esc(i.n)}，按了可以改品名">${esc(i.n)}<i aria-hidden="true">✎</i></button></h3><span class="mute">${here?(loose(i.u)?i.p?'只能現場秤':'論斤，還沒填價格':'還沒填價格'):i.st==='價格待定'?'還沒填價格':on?'客人可以訂':'客人不能點'}</span></div>${here?'<span></span>':`<button type="button" class="sw" data-a="sw" data-id="${esc(i.id)}" aria-pressed="${!on}">${on?'還有':'賣完了'}</button>`}
   ${en&&en.id===i.id?nameBox(i):''}${i.st==='賣完'?'':`<div class="row"><label>$<input inputmode="numeric" maxlength="5" data-a="price" data-id="${esc(i.id)}" value="${i.p||''}" aria-label="${esc(i.n)}價格"></label><button type="button" class="un" data-a="un" data-id="${esc(i.id)}" aria-expanded="${ou===i.id}" aria-label="${esc(i.n)}現在一份是 ${esc(i.u)}，按了可以換">／${esc(i.u)}<i aria-hidden="true">${ou===i.id?'▲':'▼'}</i></button>${on&&!D.shop.free?`<span class="st" style="margin-left:auto"><button type="button" data-a="step" data-id="${esc(i.id)}" data-d="-1" aria-label="${esc(i.n)}少一份">−</button><b>${i.s} 份</b><button type="button" data-a="step" data-id="${esc(i.id)}" data-d="1" aria-label="${esc(i.n)}多一份">＋</button></span>`:''}</div>${ou===i.id?unit(i):''}`}</li>`};
  $('ml').innerHTML=(nb.length?hd(`${nb.length} 樣還沒填價格，填了客人就能訂`)+nb.map(item).join('')+hd('已經有價格的'):'')+D.items.filter(i=>!bare(i)).map(item).join('')};
 const go=async(op,a)=>{say('mn','存檔中…');const r=op?await call('mDo',T,op,a):await call('mData',T);if(!r)return;if('login'in r)return mem.set(''),login({url:r.login,msg:'登入過期了，請再登入一次。'});if(r.items)D=r;dl='';gone=r.gone||null;note=r.err||r.note||(op?'存好了。':'');draw();return r};
 $('app').addEventListener('click',e=>{const b=e.target.closest('button[data-a]');if(!b)return;const d=b.dataset;if(d.a==='tab'){tab=d.id;note='';return draw()}if(d.a==='re')return go();if(d.a==='dl'){dl=d.no?d.no+d.at:'';note='';draw();const f=document.querySelector(dl?'.del':'.dq');return f&&f.focus({preventScroll:true})}if(d.a==='un'){ou=ou===d.id?'':d.id;en=null;note='';return draw()}if(d.a==='en'){const i=D.items.find(x=>x.id===d.id);en=en&&en.id===d.id||!i?null:{id:i.id,v:i.n};ou='';note='';draw();if(en){$('nn').focus();$('nn').select()}return}if(d.a==='unit')return go('unit',{id:d.id,w:d.w,q:+d.q});if(d.a==='same')return go('same');if(d.a==='sw')return go('sw',{id:d.id});if(d.a==='step')return go('step',{id:d.id,d:+d.d});if(d.a==='order')return go('order',{act:d.id,no:d.no,at:d.at})});
 $('po').addEventListener('toggle',e=>{if(e.target.id==='od')oo=e.target.open},true);
 $('ml').addEventListener('change',e=>{if(e.target.dataset.a==='price')go('price',{id:e.target.dataset.id,p:e.target.value.trim()})});
 $('ml').addEventListener('submit',async e=>{e.preventDefault();const f=e.target;if(busy||!f.dataset.id)return;const o=en;o.v=$('nn').value.trim();const r=await go('name',{id:o.id,n:o.v});if(r&&!r.err&&en===o){en=null;draw()}});
 const shrink=f=>new Promise(r=>{if(!f)return r('');const u=URL.createObjectURL(f),m=new Image();m.onerror=()=>r('');m.onload=()=>{const c=document.createElement('canvas'),z=Math.min(m.width,m.height);c.width=c.height=220;c.getContext('2d').drawImage(m,(m.width-z)/2,(m.height-z)/2,z,z,0,0,220,220);URL.revokeObjectURL(u);let q=.8,s=c.toDataURL('image/jpeg',q);while(s.length>40000&&q>.3)s=c.toDataURL('image/jpeg',q-=.15);r(s)};m.src=u});
 $('af').onsubmit=async e=>{e.preventDefault();say('ae','');const r=await go('add',{n:$('an').value,p:$('ap').value,u:$('au').value,q:$('aq').value,img:await shrink($('ai').files[0])});if(!r)return;if(r.err)return say('ae',r.err);$('af').reset();$('dd').open=false;$('mn').scrollIntoView({block:'center'})};
 draw();
};
const login=b=>{const u=/^https:\/\/access\.line\.me\//.test(b.url||'')?b.url:'';$('app').innerHTML=`<div class="login"><div class="sign hand" style="margin:0 0 16px;font-size:32px">水果攤管理</div><p>${esc(b.msg||(u?'用你自己的 LINE 登入，只有店裡的人打得開。':'LINE 登入還沒設定好。'))}</p>${u?`<a href="${esc(u)}">用 LINE 登入</a>`:''}</div>`};

const fail=again=>{$('app').innerHTML='<div class="login"><p>沒連上，請檢查網路再試一次。</p><button class="go wide" type="button" id="ag" style="margin-top:20px">再試一次</button></div>';$('ag').onclick=again};
const wait=t=>{$('app').innerHTML=`<div class="login"><p role="status">${t}</p></div>`};
const startShop=async()=>{$('app').innerHTML=`<div class="hero"><div class="w"><div class="sign"><h1>今天有什麼</h1></div><p>Abby豬小妹水果攤。在這裡訂，來店裡拿或送到家。現金、LINE Pay、轉帳都可以。</p></div></div><div class="w"><p role="status" style="padding-block:32px">水果正在上架…</p></div>`;
 const r=await api({f:'shop',...(TEST?{t:mem.get()}:{})});if(!r||!r.data)return fail(startShop);BOOT=r;shop()};
const enter=r=>{if(r.token)mem.set(r.token);BOOT=r;r.mode==='manage'?manage():login(r)};
const startManage=async()=>{wait('打開中…');const u=new URLSearchParams(location.search),code=u.get('code'),state=u.get('state');
 if(u.has('code')||u.has('error'))history.replaceState(null,'',location.pathname);
 if(code&&state){const r=await api({f:'back',code,state});return r?enter(r):fail(startManage)}
 const t=mem.get();if(t){const r=await api({f:'mdata',t});if(!r)return fail(startManage);if(r.items)return enter({mode:'manage',token:t,data:r});mem.set('')}
 const r=await api({f:'login'});r&&'url'in r?login(u.has('error')?{...r,msg:'你取消了登入。要進來請再按一次。'}:r):fail(startManage)};
ADMIN?startManage():startShop();
})();
