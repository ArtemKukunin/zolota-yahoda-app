// Синхронізація: стан S <-> записи в базі. Незбережене = різниця між S і base.
window.Cloud=(()=>{
const cfg=window.APP_CONFIG||{},LISTS=['fields','rot','works','harvest','intake','crates','moves','people','tx','mats','tasks','users','log'];
const canon=x=>JSON.stringify(x,(k,v)=>v&&typeof v=='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(q=>[q,v[q]])):v);
const dbp=new Promise((ok,no)=>{const r=indexedDB.open('zy',1);r.onupgradeneeded=()=>r.result.createObjectStore('kv');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
const kv=async(m,...a)=>{const d=await dbp;return new Promise((ok,no)=>{const t=d.transaction('kv',m=='get'?'readonly':'readwrite'),r=t.objectStore('kv')[m](...a);t.oncomplete=()=>ok(r.result);t.onerror=()=>no(t.error)})};
let sb,who,base={},seq=0,H,busy=false,again=false,timer,state='',lastErr='';
const key=(k,i)=>k+'|'+i;
function flat(S){const m=new Map();LISTS.forEach(k=>S[k].forEach(o=>m.set(key(k,o.id),o)));m.set('settings|main',{mods:S.mods,rates:S.rates,open:S.open,alloc:S.alloc});m.set('settings|prices',{prices:S.prices});return m}
function diff(S){const m=flat(S),out=[];for(const[q,o]of m){const b=base[q],j=canon(o);if(!b||!q.startsWith('log|')&&(b.d||b.j!==j))out.push({q,j,o,v:b?b.v:0,d:false})}
 for(const q in base)if(!base[q].d&&!m.has(q)&&!q.startsWith('log|'))out.push({q,j:base[q].j,o:JSON.parse(base[q].j),v:base[q].v,d:true});return out}
function put(S,q,o){const i=q.indexOf('|'),k=q.slice(0,i),id=q.slice(i+1);if(k=='settings'){if(o)Object.assign(S,o);return}const l=S[k],n=l.findIndex(x=>x.id==id);if(!o){if(n>=0)l.splice(n,1)}else if(n>=0)l[n]=o;else l.push(o)}
const order=S=>LISTS.forEach(k=>S[k].sort((a,b)=>{const x=base[key(k,a.id)]?.c||'9',y=base[key(k,b.id)]?.c||'9';return x<y?-1:x>y?1:0}));
const store=()=>who&&kv('put',{base,seq,S:H.get()},'farm:'+who.uid+who.farm);
const pending=()=>diff(H.get()).length;
function set(s,e=''){state=s;lastErr=e;H.status(s,who?pending():0,e)}
async function rpc(f,a){const{data,error}=await sb.rpc(f,a);if(error)throw error;return data}
async function sync(){if(!who)return;if(busy){again=true;return}busy=true;clearTimeout(timer);let ch=false;const lost=[];
 try{set('sync');for(let n=0;n<40;n++){const d=diff(H.get()).slice(0,200);if(!d.length)break;
   const res=await rpc('push_changes',{p_farm:who.farm,p_changes:d.map(x=>({k:x.q.split('|')[0],i:x.q.slice(x.q.indexOf('|')+1),v:x.v,d:x.d,j:x.o}))});
   res.forEach((r,i)=>{const x=d[i],S=H.get();
    if(r.st=='ok'){base[x.q]={v:r.v,d:r.d,c:r.c,j:x.j};if(r.k=='log'){put(S,x.q,r.j);base[x.q].j=canon(r.j);ch=true}}
    else{lost.push([r.st,x.o]);ch=true;if(r.st=='conflict'&&r.j){base[x.q]={v:r.v,d:r.d,c:r.c,j:canon(r.j)};put(S,x.q,r.d?null:r.j)}else put(S,x.q,base[x.q]&&!base[x.q].d?JSON.parse(base[x.q].j):null)
      if(r.st=='denied'&&!base[x.q]&&x.q.startsWith('settings'))base[x.q]={v:0,d:false,j:x.j}}});
   await store()}
  const rows=await rpc('pull_changes',{p_farm:who.farm,p_since:seq}),S=H.get(),pend=new Set(diff(S).map(x=>x.q));let re=false;
  for(const r of rows){seq=Math.max(seq,r.s);const q=key(r.k,r.i),b=base[q];if(b&&b.v>=r.v)continue;if(pend.has(q)&&b)continue;base[q]={v:r.v,d:r.d,c:r.c,j:canon(r.j)};put(S,q,r.d?null:r.j);re=true}
  if(re)order(S);await store();set(pending()?'wait':'ok');if(re||lost.length)H.changed(lost);else if(ch)H.changed([],true)
 }catch(e){const off=!navigator.onLine||/fetch|network|load failed/i.test(e.message||'');set(off?'offline':'error',e.message||String(e));if(e.code=='42501'||e.code=='PGRST301')H.denied()}
 busy=false;timer=setTimeout(sync,again?50:20000);again=false}
async function open(h){H=h;if(!cfg.url)return'unset';sb=supabase.createClient(cfg.url,cfg.key,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
 addEventListener('online',()=>sync());addEventListener('offline',()=>set('offline'));document.addEventListener('visibilitychange',()=>document.hidden||sync());
 const{data}=await sb.auth.getSession();if(data?.session)return enter(data.session.user.id);
 const last=await kv('get','last');if(last&&!navigator.onLine)return enter(last.uid);return'login'}
async function enter(uid){let a;try{a=(await rpc('my_access'))[0];if(!a){await sb.auth.signOut();return'noaccess'}who={uid,farm:a.farm,name:a.name,owner:a.owner,perm:a.perm,farmName:a.farm_name};await kv('put',who,'last')}
 catch(e){who=await kv('get','last');if(!who||who.uid!=uid){who=null;return'login'}}
 const c=await kv('get','farm:'+who.uid+who.farm);if(c){base=c.base;seq=c.seq;H.load(c.S)}else{base={};seq=0;H.load(null);try{const rows=await rpc('pull_changes',{p_farm:who.farm,p_since:0});if(rows.length){const S=H.blank();S.users=[];for(const r of rows){seq=Math.max(seq,r.s);base[key(r.k,r.i)]={v:r.v,d:r.d,c:r.c,j:canon(r.j)};if(!r.d)put(S,key(r.k,r.i),r.j)}H.load(S)}}catch(e){who=null;return'offline'}}
 sync();return'ok'}
return{on:true,open,sync,pending,who:()=>who,
 changed(){store();set(state=='offline'?'offline':'wait');clearTimeout(timer);timer=setTimeout(sync,400)},
 async login(name,pass){name=name.trim().toLowerCase();const{data,error}=await sb.auth.signInWithPassword({email:name.includes('@')?name:name+'@'+cfg.loginDomain,password:pass});
  if(error)return/fetch|network|load failed/i.test(error.message)?'offline':error.status==429?'many':'wrong';return enter(data.user.id)},
 async logout(){await kv('delete','farm:'+who.uid+who.farm);await kv('delete','last');await sb.auth.signOut({scope:'local'});location.reload()}}
})();
