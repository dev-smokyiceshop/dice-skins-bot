import { makeGif } from './gif.js';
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
