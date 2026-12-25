let H="<!doctype html><html lang=\"ru\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,maximum-scale=1\"><meta name=\"theme-color\" content=\"#0d0d15\"><title>DiceSkins · Fair Dice</title><style>\n:root{color-scheme:dark;font-family:Inter,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif}*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 50% 18%,#302252 0%,#171122 38%,#0b0b11 83%);color:#f8f7ff;min-height:100dvh}.shell{max-width:480px;margin:auto;padding:25px 20px 40px}.top{display:flex;justify-content:space-between;align-items:center}.logo{font-weight:850;letter-spacing:-.5px;font-size:22px}.logo span{color:#bd95ff}.chip{border:1px solid #ffffff22;border-radius:30px;padding:8px 12px;background:#ffffff0a;color:#c8b9dd;font-size:12px}.tag{letter-spacing:2px;text-transform:uppercase;color:#b5a2d1;font-size:11px;text-align:center;margin-top:52px}.h{font-size:34px;font-weight:850;letter-spacing:-1.3px;text-align:center;margin:8px 0 2px}.sub{text-align:center;color:#aca0bd;font-size:13px}.stage{height:292px;display:grid;place-items:center;perspective:750px;position:relative;touch-action:pan-y}.halo{position:absolute;width:270px;height:170px;border-radius:50%;background:#9a4bff2b;filter:blur(46px);top:72px}.floor{position:absolute;bottom:28px;width:150px;height:23px;background:#05020a88;filter:blur(13px);border-radius:50%}.cube{position:relative;transform-style:preserve-3d;width:116px;height:116px;transform:rotateX(-25deg) rotateY(-35deg);filter:drop-shadow(0 0 18px #9160ff77);transition:transform .3s}.face{position:absolute;width:116px;height:116px;display:grid;place-items:center;border:1.5px solid #ffffff6b;border-radius:23px;background:linear-gradient(140deg,#e7ccffdd,#8553c7cc 49%,#321858e9);box-shadow:inset 0 0 22px #ffffff36,0 0 18px #a05cff49;backface-visibility:hidden}.face b{font-size:76px;color:#ffffff;font-weight:900;text-shadow:0 2px 9px #280c45;line-height:1}.f1{transform:translateZ(58px)}.f6{transform:rotateY(180deg) translateZ(58px)}.f2{transform:rotateY(90deg) translateZ(58px)}.f5{transform:rotateY(-90deg) translateZ(58px)}.f3{transform:rotateX(90deg) translateZ(58px)}.f4{transform:rotateX(-90deg) translateZ(58px)}.result{text-align:center;height:31px;color:#e2cdff;font-size:14px;font-weight:700}.buttons{display:flex;gap:10px}.primary,.secondary{border:0;border-radius:18px;padding:17px 15px;font-size:15px;font-weight:780;cursor:pointer}.primary{background:linear-gradient(110deg,#b48cff,#743fe3);color:white;box-shadow:0 8px 25px #823dff55;flex:1}.primary:disabled{opacity:.45}.secondary{background:#ffffff12;color:white;border:1px solid #ffffff17}.section{margin-top:34px}.section-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px}.section-head h2{font-size:19px;letter-spacing:-.4px;margin:0}.muted{color:#9586aa;font-size:12px}.skins{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.skin{border-radius:17px;background:#ffffff08;border:1px solid #ffffff17;min-height:121px;padding:12px 6px;text-align:center;cursor:pointer;color:white}.skin.active{border-color:#b78dff;background:#a66cff22}.orb{display:block;width:48px;height:48px;border-radius:13px;transform:rotate(-15deg);margin:4px auto 12px;box-shadow:inset -9px -8px 16px #0007,0 5px 20px #0007;border:1px solid #ffffff88}.skin-name{font-size:12px;font-weight:750}.skin-desc{font-size:10px;color:#a898bd;margin-top:5px}.note{margin-top:27px;padding:14px;border:1px solid #ffffff13;background:#ffffff06;border-radius:15px;font-size:12px;color:#ac9cbd;line-height:1.6}.note strong{color:#dfcaff}a{color:#d3b0ff}.status{font-size:11px;color:#8e7e9f;text-align:center;padding:19px}.loading{animation:glow 1s ease-in-out infinite alternate}@keyframes glow{to{filter:drop-shadow(0 0 32px #c67aff)}}@media(max-width:380px){.shell{padding:20px 15px}.skins{gap:7px}.stage{height:260px}}\n</style></head><body><main class=\"shell\"><header class=\"top\"><div class=\"logo\">DICE<span>SKINS</span><div style=\"font-size:10px;letter-spacing:1.6px;color:#867b9e\">TELEGRAM EXPERIENCE</div></div><div class=\"chip\">✦ v0.3</div></header><div class=\"tag\">YOUR DICE · YOUR STYLE</div><h1 class=\"h\">Брось судьбу.</h1><p class=\"sub\">Честный бросок. Уникальный стиль.</p><div class=\"stage\"><div class=\"halo\"></div><div class=\"floor\"></div><div id=\"cube\" class=\"cube\"><div class=\"face f1\"><b>⚀</b></div><div class=\"face f6\"><b>⚅</b></div><div class=\"face f2\"><b>⚁</b></div><div class=\"face f5\"><b>⚄</b></div><div class=\"face f3\"><b>⚂</b></div><div class=\"face f4\"><b>⚃</b></div></div></div><div class=\"result\" id=\"result\">Готов к броску</div><div class=\"buttons\"><button id=\"roll\" class=\"primary\">🎲 Бросить кубик</button><button id=\"share\" class=\"secondary\">↗ Поделиться</button></div><section class=\"section\"><div class=\"section-head\"><h2>Коллекция</h2><span class=\"muted\">3 скина</span></div><div id=\"skins\" class=\"skins\"></div></section><div class=\"note\"><strong>Без подкруток.</strong> Значение 1–6 генерируется сервером из криптографически стойкого случайного числа. Анимация заканчивается на выбранной грани. Результат фиксируется в базе, а отправленный кубик пытается воспроизвести короткую GIF-анимацию в Telegram. Публичный аудит пока разрабатывается.</div><div class=\"status\" id=\"status\">DiceSkins v0.3 · Cloudflare Workers</div></main><script>\nconst skins=[{id:'amethyst',name:'Amethyst',desc:'EPIC',a:'#e1b3ff',b:'#6935c1'},{id:'midnight',name:'Midnight',desc:'RARE',a:'#7e86a2',b:'#111522'},{id:'imperial',name:'Imperial',desc:'LEGENDARY',a:'#ffe0a1',b:'#925416'}];let current='amethyst',rolling=false,turnX=-25,turnY=-35,serial=0;const cube=document.getElementById('cube'),roll=document.getElementById('roll'),result=document.getElementById('result');function applySkin(id){current=id;const s=skins.find(x=>x.id===id);document.querySelectorAll('.face').forEach(el=>{el.style.background=`linear-gradient(140deg,${s.a}ee,${s.b}ee 76%,#100b20)`});document.getElementById('skins').innerHTML=skins.map(s=>`<button type=\"button\" data-id=\"${s.id}\" class=\"skin ${current===s.id?'active':''}\"><i class=\"orb\" style=\"background:linear-gradient(140deg,${s.a},${s.b})\"></i><div class=\"skin-name\">${s.name}</div><div class=\"skin-desc\">${s.desc}</div></button>`).join('');document.querySelectorAll('.skin').forEach(b=>b.onclick=()=>applySkin(b.dataset.id))}applySkin(current);const orientations={1:[0,0],2:[0,-90],3:[-90,0],4:[90,0],5:[0,90],6:[0,180]};async function throwDice(){if(rolling)return;rolling=true;roll.disabled=true;result.textContent='Бросаем…';try{const response=await fetch('/api/roll',{method:'POST',headers:{'Content-Type':'application/json','X-Idempotency-Key':crypto.randomUUID()},body:JSON.stringify({skin:current})});if(!response.ok)throw Error('server');const data=await response.json();const [x,y]=orientations[data.value];const spins=3+serial*2;const xf=x+360*spins,yf=y+360*spins;cube.style.transition='transform 2.5s cubic-bezier(.16,.85,.22,1)';cube.classList.add('loading');cube.style.transform=`rotateX(${xf}deg) rotateY(${yf}deg)`;await new Promise(resolve=>setTimeout(resolve,2520));cube.classList.remove('loading');cube.style.transition='none';cube.style.transform=`rotateX(${x}deg) rotateY(${y}deg)`;turnX=x;turnY=y;serial++;result.textContent=`Выпало ${data.value} · #${data.id.slice(0,8)}`;document.getElementById('status').textContent=`Бросок ${data.id} · ${new Date(data.createdAt).toLocaleTimeString()}`;}catch(e){result.textContent='Ошибка подключения · попробуйте снова'}finally{rolling=false;roll.disabled=false}}roll.onclick=throwDice;document.getElementById('share').onclick=()=>{const username=window.DICE_BOT_USERNAME||'';const url=username?`https://t.me/${username}?start=play`:`${location.origin}`;if(navigator.share){navigator.share({title:'DiceSkins',url}).catch(()=>{})}else if(navigator.clipboard){navigator.clipboard.writeText(url).then(()=>{result.textContent='Ссылка скопирована'})}else location.href=url};let down=null;cube.addEventListener('pointerdown',e=>{if(rolling)return;down={x:e.clientX,y:e.clientY};cube.setPointerCapture(e.pointerId)});cube.addEventListener('pointermove',e=>{if(!down||rolling)return;turnY+=(e.clientX-down.x)*.75;turnX-=(e.clientY-down.y)*.75;down={x:e.clientX,y:e.clientY};cube.style.transition='none';cube.style.transform=`rotateX(${turnX}deg) rotateY(${turnY}deg)`});cube.addEventListener('pointerup',()=>down=null);cube.addEventListener('pointercancel',()=>down=null);\n</script></body></html>\n";
// Deterministic non-looping GIF asset renderer for a dice result.
// GIF has no NETSCAPE looping extension. Telegram may transcode/loop media independently.
const S=144, COLORS={amethyst:[[18,10,37],[160,98,250],[244,218,255]],midnight:[[9,17,31],[60,102,178],[203,234,255]],imperial:[[34,19,9],[215,149,48],[255,239,177]]};
const PIPS={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,-1],[-1,1],[1,1]],5:[[-1,-1],[1,-1],[0,0],[-1,1],[1,1]],6:[[-1,-1],[1,-1],[-1,0],[1,0],[-1,1],[1,1]]};
function colorTable(skin){const out=new Uint8Array(256*3),[base,accent,light]=COLORS[skin]||COLORS.amethyst;const palette=[[0,0,0],base,accent,light,[253,250,255],[8,6,13],[33,26,46],[255,255,255],[121,86,170],[74,52,116],[84,70,116],[37,25,55],[212,191,248],[134,93,189],[192,156,241],[45,36,61]];palette.forEach((c,i)=>out.set(c,i*3));return out}
function frame(face,t){const pix=new Uint8Array(S*S);const progress=Math.min(t/12,1), angle=(1-progress)**2.4 * 13, lift=Math.max(0,Math.sin(Math.min(t,12)/12*Math.PI*3))*17*(1-progress)+((t<12)?7:0),cx=S/2,cy=S/2-lift;
 function put(x,y,c){x|=0;y|=0;if(x>=0&&y>=0&&x<S&&y<S)pix[y*S+x]=c}
 function circle(cx,cy,r,c){for(let y=Math.floor(cy-r);y<=cy+r;y++)for(let x=Math.floor(cx-r);x<=cx+r;x++)if((x-cx)**2+(y-cy)**2<=r*r)put(x,y,c)}
 function poly(points,c){let ymin=Math.max(0,Math.floor(Math.min(...points.map(p=>p[1])))),ymax=Math.min(S-1,Math.ceil(Math.max(...points.map(p=>p[1]))));for(let y=ymin;y<=ymax;y++){let xx=[];for(let i=0;i<points.length;i++){let a=points[i],b=points[(i+1)%points.length];if((a[1]<=y&&b[1]>y)||(b[1]<=y&&a[1]>y))xx.push(a[0]+(y-a[1])*(b[0]-a[0])/(b[1]-a[1]))}xx.sort((a,b)=>a-b);for(let i=0;i<xx.length;i+=2)for(let x=Math.ceil(xx[i]);x<=Math.floor(xx[i+1]);x++)put(x,y,c)}}
 // elliptical ground shadow
 for(let y=116;y<132;y++)for(let x=24;x<120;x++)if(((x-72)/49)**2+((y-123)/8)**2<1)put(x,y,11);
 const spin=Math.sin(angle),width=58+spin*12,height=58+Math.cos(angle*0.9)*5,dx=width/2,dy=height/2,slant=19;
 let A=[cx-dx,cy-dy+10],B=[cx+dx,cy-dy+10],C=[cx+dx,cy+dy+10],D=[cx-dx,cy+dy+10];
 poly([[A[0],A[1]],[B[0],B[1]],[B[0]-slant,B[1]-17],[A[0]+slant,A[1]-17]],3);
 poly([B,[B[0]-slant,B[1]-17],[C[0]-slant,C[1]-17],C],9);
 poly([A,B,C,D],2);poly([[A[0]+4,A[1]+4],[B[0]-4,B[1]+4],[C[0]-4,C[1]-4],[D[0]+4,D[1]-4]],14);
 // clean face contrast and subtle insets
 poly([[A[0]+7,A[1]+7],[B[0]-7,B[1]+7],[C[0]-7,C[1]-7],[D[0]+7,D[1]-7]],3);
 const mapping=PIPS[face]||PIPS[1];for(const [xx,yy]of mapping){let px=cx+xx*15,py=cy+10+yy*15;circle(px,py,5,5);circle(px-1,py-1,3,4)}
 for(let i=0;i<8;i++)circle(cx-24+i*7,cy-32,1,4);
 return pix}
function gifLzw(pixels){const minCodeSize=8,clear=256,end=257;let next=258,bits=9,dict=new Map(),out=[],acc=0,nb=0;
 const emit=(n)=>{acc|=n<<nb;nb+=bits;while(nb>=8){out.push(acc&255);acc>>>=8;nb-=8}};
 emit(clear);let w=String.fromCharCode(pixels[0]);for(let i=1;i<pixels.length;i++){const c=String.fromCharCode(pixels[i]),wc=w+c;if(dict.has(wc)){w=wc;continue}emit(w.length===1?w.charCodeAt(0):dict.get(w));if(next<4096){dict.set(wc,next++);if(next>(1<<bits)&&bits<12)bits++}else{emit(clear);dict.clear();next=258;bits=9}w=c}
 emit(w.length===1?w.charCodeAt(0):dict.get(w));emit(end);if(nb)out.push(acc&255);return out}
function makeGif(skin,face){if(!Object.hasOwn(COLORS,skin)||!Number.isInteger(face)||face<1||face>6)throw Error('invalid media');const out=[];const bytes=s=>{for(let i=0;i<s.length;i++)out.push(s.charCodeAt(i))};const word=n=>{out.push(n&255,(n>>8)&255)};bytes('GIF89a');word(S);word(S);out.push(0xf7,0,0);out.push(...colorTable(skin));
 // animation without loop extension; display final state for 2.5 seconds
 for(let t=0;t<17;t++){out.push(0x21,0xf9,4,1,0,0,0,0);const delay=t===16?250:8;out[out.length-4]=delay&255;out[out.length-3]=(delay>>8)&255;out.push(0x2c);word(0);word(0);word(S);word(S);out.push(0,8);const data=gifLzw(frame(face,t));for(let i=0;i<data.length;i+=255){const chunk=data.slice(i,i+255);out.push(chunk.length,...chunk)}out.push(0)}out.push(0x3b);return new Uint8Array(out)}


// DiceSkins v0.2.0 — immutable rolls with D1 and Telegram inline support.
const SKINS = Object.freeze({amethyst:'Amethyst',midnight:'Midnight',imperial:'Imperial'});
const FACES = ['⚀','⚁','⚂','⚃','⚄','⚅'];
function reply(value,status=200){return new Response(JSON.stringify(value),{status,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}})}
function fairValue(){const size=2**32, limit=size-(size%6);let n;do{n=crypto.getRandomValues(new Uint32Array(1))[0]}while(n>=limit);return n%6+1}
function skinOf(value){return Object.hasOwn(SKINS,value)?value:'amethyst'}
function timestamp(){return new Date().toISOString()}
async function getOrCreate(env,key,skin,source){
 if(!env.DB)throw Error('D1 not configured');
 const candidate={id:crypto.randomUUID(),key,skin:skinOf(skin),source,value:fairValue(),createdAt:timestamp()};
 await env.DB.prepare('INSERT OR IGNORE INTO rolls (id,roll_key,source,skin,value,created_at) VALUES (?,?,?,?,?,?)')
   .bind(candidate.id,candidate.key,candidate.source,candidate.skin,candidate.value,candidate.createdAt).run();
 const existing=await env.DB.prepare('SELECT id,skin,value,created_at FROM rolls WHERE roll_key=?').bind(key).first();
 if(!existing)throw Error('Roll persistence failed');
 return {id:existing.id,skin:existing.skin,value:existing.value,createdAt:existing.created_at};
}
async function telegram(env,method,data){
 const response=await fetch('https://api.telegram.org/bot'+env.BOT_TOKEN+'/'+method,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
 const body=await response.json();
 if(!response.ok||!body.ok)throw Error('Telegram '+method+': '+String(body.description||response.status));
 return body.result;
}
function finalText(r){return `🎲 DiceSkins · ${SKINS[r.skin]}\n${FACES[r.value-1]} ${r.value}\nБросок #${r.id.slice(0,8)}`}
function skinFromResultId(id){const match=/^sk:(amethyst|midnight|imperial):[a-z0-9-]+$/i.exec(id||'');return match?match[1].toLowerCase():null}
async function handleInline(q,env){
 const query=(q.query||'').trim().toLowerCase();
 const results=Object.entries(SKINS).filter(([id,title])=>!query||id.includes(query)||title.toLowerCase().includes(query)).map(([id,title])=>({
  type:'article',id:`sk:${id}:${crypto.randomUUID().slice(0,8)}`,title:`🎲 ${title}`,description:'Честный бросок после отправки · 1–6',
  input_message_content:{message_text:`🎲 DiceSkins · ${title}\nКубик готовится к броску…`},
  reply_markup:{inline_keyboard:[[{text:'🎲 Бросить (если не запустился)',callback_data:`roll:${id}`}]]}
 }));
 await telegram(env,'answerInlineQuery',{inline_query_id:q.id,results,cache_time:0,is_personal:true});
}
async function editInline(env,address,roll){
 const media={type:'animation',media:(env.PUBLIC_URL||'https://dice-skins-bot.dev-smokyiceshop.workers.dev')+'/media/'+roll.skin+'/'+roll.value+'.gif',caption:finalText(roll)};
 try{await telegram(env,'editMessageMedia',{...address,media});return}
 catch(mediaError){
  console.warn('Inline media unavailable; switching to text result',String(mediaError));
  try{await telegram(env,'editMessageText',{...address,text:finalText(roll)})}
  catch(textError){if(!String(textError).includes('message is not modified'))throw textError}
 }
}
async function handleChosen(chosen,env){
 const skin=skinFromResultId(chosen.result_id);
 if(!skin||!chosen.inline_message_id)return;
 const id=chosen.inline_message_id;
 const r=await getOrCreate(env,'inline:'+id,skin,'inline');
 await editInline(env,{inline_message_id:id},r);
}
async function handleCallback(q,env){
 const m=/^roll:(amethyst|midnight|imperial)$/.exec(q.data||'');
 if(!m){await telegram(env,'answerCallbackQuery',{callback_query_id:q.id,text:'Неизвестное действие'});return}
 let address,key;
 if(q.inline_message_id){address={inline_message_id:q.inline_message_id};key='inline:'+q.inline_message_id}
 else if(q.message?.chat?.id!=null&&q.message?.message_id!=null){address={chat_id:q.message.chat.id,message_id:q.message.message_id};key='inline-chat:'+q.message.chat.id+':'+q.message.message_id}
 else{await telegram(env,'answerCallbackQuery',{callback_query_id:q.id,text:'Сообщение недоступно'});return}
 const r=await getOrCreate(env,key,m[1],'inline');
 await editInline(env,address,r);
 await telegram(env,'answerCallbackQuery',{callback_query_id:q.id,text:'Результат зафиксирован: '+r.value,show_alert:false});
}
async function handleMessage(message,update,env){
 const text=message?.text||'';
 if(/^\/(start|help)(?:@\w+)?(?:\s|$)/i.test(text)){
  const base=env.PUBLIC_URL||'https://dice-skins-bot.dev-smokyiceshop.workers.dev';
  await telegram(env,'sendMessage',{chat_id:message.chat.id,text:'🎲 DiceSkins\n\nВыберите скин и отправьте кубик через @username бота в любом чате. Результат выбирается только после отправки. Если автоматический бросок недоступен, нажмите кнопку в сообщении.',reply_markup:{inline_keyboard:[[{text:'✨ Открыть коллекцию',url:base},{text:'↗ Отправить кубик',switch_inline_query:''}]]}});
 }else if(/^\/roll(?:@\w+)?(?:\s|$)/i.test(text)){
  const r=await getOrCreate(env,'command:'+update.update_id,'amethyst','command');
  await telegram(env,'sendMessage',{chat_id:message.chat.id,text:finalText(r)});
 }
}
async function dispatchTelegram(update,env){
 if(update.inline_query)return handleInline(update.inline_query,env);
 if(update.chosen_inline_result)return handleChosen(update.chosen_inline_result,env);
 if(update.callback_query)return handleCallback(update.callback_query,env);
 if(update.message)return handleMessage(update.message,update,env);
}
async function processUpdate(update,env){
 if(!Number.isSafeInteger(update.update_id))throw Error('Bad update_id');
 const now=timestamp();
 const insert=await env.DB.prepare("INSERT OR IGNORE INTO processed_updates(update_id,state,updated_at) VALUES (?,'processing',?)").bind(update.update_id,now).run();
 if(!insert.meta?.changes){
  const stale=new Date(Date.now()-120000).toISOString();
  const reclaim=await env.DB.prepare("UPDATE processed_updates SET state='processing',updated_at=? WHERE update_id=? AND (state='failed' OR (state='processing' AND updated_at<?))").bind(now,update.update_id,stale).run();
  if(!reclaim.meta?.changes)return;
 }
 try{
  await dispatchTelegram(update,env);
  await env.DB.prepare("UPDATE processed_updates SET state='done', updated_at=? WHERE update_id=?").bind(timestamp(),update.update_id).run();
 }catch(error){
  await env.DB.prepare("UPDATE processed_updates SET state='failed', updated_at=? WHERE update_id=?").bind(timestamp(),update.update_id).run();
  throw error;
 }
}
export default {async fetch(request,env){
 const u=new URL(request.url);
 const gifRoute=/^\/media\/(amethyst|midnight|imperial)\/([1-6])\.gif$/.exec(u.pathname);
 if(gifRoute&&request.method==='GET')return new Response(makeGif(gifRoute[1],Number(gifRoute[2])),{headers:{'Content-Type':'image/gif','Cache-Control':'public, max-age=31536000, immutable','X-Content-Type-Options':'nosniff'}});
 if(u.pathname==='/health'&&request.method==='GET')return reply({ok:true,version:'0.3.0',botConfigured:!!env.BOT_TOKEN&&!!env.WEBHOOK_SECRET,databaseConfigured:!!env.DB});
 if(u.pathname==='/api/roll'&&request.method==='POST'){
  if(request.headers.get('Origin')&&request.headers.get('Origin')!==u.origin)return reply({error:'origin mismatch'},403);
  const idempotency=request.headers.get('X-Idempotency-Key');
  if(!idempotency||!/^[A-Za-z0-9._:-]{8,128}$/.test(idempotency))return reply({error:'X-Idempotency-Key required (8–128 safe characters)'},400);
  let data;try{data=await request.json()}catch{return reply({error:'invalid JSON'},400)}
  try{return reply(await getOrCreate(env,'web:'+idempotency,skinOf(data?.skin),'web'))}
  catch(e){console.error('roll error',String(e));return reply({error:'roll unavailable'},503)}
 }
 const path=/^\/api\/roll\/([a-f0-9-]{36})$/.exec(u.pathname);
 if(path&&request.method==='GET'){
  if(!env.DB)return reply({error:'database unavailable'},503);
  const r=await env.DB.prepare('SELECT id,skin,value,created_at FROM rolls WHERE id=?').bind(path[1]).first();
  return r?reply({id:r.id,skin:r.skin,value:r.value,createdAt:r.created_at}):reply({error:'not found'},404);
 }
 if(u.pathname==='/telegram/webhook'&&request.method==='POST'){
  if(!env.BOT_TOKEN||!env.WEBHOOK_SECRET||!env.DB)return reply({error:'bot not configured'},503);
  if(request.headers.get('X-Telegram-Bot-Api-Secret-Token')!==env.WEBHOOK_SECRET)return reply({error:'unauthorized'},403);
  let update;try{update=await request.json()}catch{return reply({error:'invalid JSON'},400)}
  try{await processUpdate(update,env);return reply({ok:true})}
  catch(e){console.error('telegram update failure',String(e));return reply({error:'update processing failed'},502)}
 }
 if(u.pathname==='/'&&request.method==='GET')return new Response(typeof H==='string'?H:'<!doctype html><title>DiceSkins</title>',{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}});
 return reply({error:'not found'},404);
}};
export const __test={fairValue,skinOf,skinFromResultId};
