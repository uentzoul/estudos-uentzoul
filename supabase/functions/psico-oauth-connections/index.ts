// PsicoTeca: separate consent flows, no provider tokens retained.
const url=Deno.env.get("SUPABASE_URL")!;
const service=Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
const anon=Deno.env.get("SUPABASE_ANON_KEY")!;
const originPaths:Record<string,string>={
 "https://psicoteca.com":"/",
 "https://estudospsico.com.br":"/","https://www.estudospsico.com.br":"/",
 "https://uentzoul.github.io":"/estudos-uentzoul/"
};
const allowed=(o:string|null)=>!!o&&Object.hasOwn(originPaths,o);
const env=(k:string)=>Deno.env.get(k)||"";
const providers={
 drive:{id:env("PSICO_DRIVE_CLIENT_ID"),secret:env("PSICO_DRIVE_CLIENT_SECRET"),auth:"https://accounts.google.com/o/oauth2/v2/auth",token:"https://oauth2.googleapis.com/token",profile:"https://openidconnect.googleapis.com/v1/userinfo",scope:"openid profile https://www.googleapis.com/auth/drive.file"},
 spotify:{id:env("PSICO_SPOTIFY_CLIENT_ID"),secret:env("PSICO_SPOTIFY_CLIENT_SECRET"),auth:"https://accounts.spotify.com/authorize",token:"https://accounts.spotify.com/api/token",profile:"https://api.spotify.com/v1/me",scope:"user-read-private"}
};
type Provider=keyof typeof providers;
const configured=(p:Provider)=>!!(providers[p].id&&providers[p].secret);
const base64url=(a:Uint8Array)=>btoa(String.fromCharCode(...a)).replaceAll("+","-").replaceAll("/","_").replaceAll("=","");
const random=()=>base64url(crypto.getRandomValues(new Uint8Array(32)));
const sha=async(s:string)=>base64url(new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s))));
const validState=(s:unknown):s is string=>typeof s==="string"&&/^[A-Za-z0-9_-]{43}$/.test(s);
const headers=(o:string|null)=>({"Content-Type":"application/json","Cache-Control":"no-store","Referrer-Policy":"no-referrer","Vary":"Origin",...(allowed(o)?{"Access-Control-Allow-Origin":o!,"Access-Control-Allow-Headers":"authorization, apikey, content-type, x-client-info","Access-Control-Allow-Methods":"POST, GET, OPTIONS"}:{})});
const json=(o:string|null,v:unknown,status=200)=>new Response(JSON.stringify(v),{status,headers:headers(o)});
const callback=(p:Provider)=>url+"/functions/v1/psico-oauth-connections/callback/"+p;
async function rest(table:string,params:Record<string,string>,method="GET",body?:unknown,prefer="return=representation"){
 const q=new URLSearchParams(params);
 const r=await fetch(url+"/rest/v1/"+table+"?"+q,{method,headers:{apikey:service,Authorization:"Bearer "+service,"Content-Type":"application/json",Prefer:prefer},...(body===undefined?{}:{body:JSON.stringify(body)})});
 if(!r.ok)throw Error("database");
 const t=await r.text();return t?JSON.parse(t):[];
}
async function user(req:Request){
 const a=req.headers.get("Authorization")||"";if(!a.startsWith("Bearer "))return null;
 const r=await fetch(url+"/auth/v1/user",{headers:{apikey:anon,Authorization:a}});
 if(!r.ok)return null;const j=await r.json();return typeof j.id==="string"?j:null;
}
function redirect(row:{return_to:string},state:string,failed=false){
 const u=new URL(row.return_to);
 if(!allowed(u.origin)||u.pathname!==originPaths[u.origin])return new Response("Invalid return", {status:400});
 u.searchParams.set("ps_connect",state);if(failed)u.searchParams.set("ps_connect_error","1");
 return new Response(null,{status:303,headers:{Location:u.href,"Cache-Control":"no-store","Referrer-Policy":"no-referrer"}});
}
async function getProviderFlags(){
 try{const r=await fetch(url+"/auth/v1/settings",{headers:{apikey:anon}});if(!r.ok)return null;const j=await r.json();return {google:j.external?.google===true,azure:j.external?.azure===true,manualLinking:j.security_manual_linking_enabled===true};}catch{return null}
}
Deno.serve(async req=>{
 const o=req.headers.get("Origin"), u=new URL(req.url);
 if(req.method==="OPTIONS")return new Response(null,{status:allowed(o)?204:403,headers:headers(o)});
 try{
  if(req.method==="GET"&&u.pathname.includes("/callback/")){
   const p=u.pathname.split("/").at(-1) as Provider,state=u.searchParams.get("state"),code=u.searchParams.get("code");
   if(!Object.hasOwn(providers,p)||!validState(state))return new Response("Invalid authorization",{status:400,headers:headers(null)});
   const filter={state_hash:"eq."+await sha(state),provider:"eq."+p,expires_at:"gt."+new Date().toISOString(),authorization_code:"is.null"};
   if(!code||code.length>4096||u.searchParams.has("error")){
    const rows=await rest("psico_oauth_pending",filter,"DELETE");
    return rows.length===1?redirect(rows[0],state,true):new Response("Authorization expired",{status:400,headers:headers(null)});
   }
   const rows=await rest("psico_oauth_pending",filter,"PATCH",{authorization_code:code});
   return rows.length===1?redirect(rows[0],state):new Response("Authorization expired",{status:400,headers:headers(null)});
  }
  if(req.method==="GET"&&!u.pathname.includes("/callback/"))return json(o,{ok:true,auth:await getProviderFlags(),integrations:{drive:configured("drive"),spotify:configured("spotify")}});
  if(req.method!=="POST"||!allowed(o))return json(o,{error:"Origem ou método inválido."},403);
  const account=await user(req);if(!account)return json(o,{error:"Entre na sua conta."},401);
  const body=await req.json(), action=body.action,p=body.provider as Provider, uid=account.id;
  if(action==="status"){
   const rows=await rest("psico_oauth_connections",{user_id:"eq."+uid,select:"provider,display_label,connected_at"});
   return json(o,{ok:true,auth:await getProviderFlags(),integrations:{drive:configured("drive"),spotify:configured("spotify")},connections:rows,identities:(account.identities||[]).map((i:{provider:string})=>i.provider)});
  }
  if(!Object.hasOwn(providers,p))return json(o,{error:"Provedor inválido."},400);
  if(action==="disconnect"){
   await rest("psico_oauth_pending",{user_id:"eq."+uid,provider:"eq."+p},"DELETE");
   await rest("psico_oauth_connections",{user_id:"eq."+uid,provider:"eq."+p},"DELETE");
   return json(o,{ok:true});
  }
  if(!configured(p))return json(o,{error:"A integração ainda precisa ser habilitada pelo administrador."},503);
  const config=providers[p];
  if(action==="start"){
   const state=random(),verifier=random(),hash=await sha(state);
   await rest("psico_oauth_pending",{expires_at:"lt."+new Date().toISOString()},"DELETE");
   await rest("psico_oauth_pending",{user_id:"eq."+uid,provider:"eq."+p},"DELETE");
   await rest("psico_oauth_pending",{},"POST",{state_hash:hash,user_id:uid,provider:p,return_to:o!+originPaths[o!],verifier,expires_at:new Date(Date.now()+10*60*1000).toISOString()});
   const q=new URLSearchParams({client_id:config.id,response_type:"code",redirect_uri:callback(p),scope:config.scope,state,code_challenge:await sha(verifier),code_challenge_method:"S256"});
   if(p==="drive")q.set("prompt","select_account consent");
   return json(o,{ok:true,state,authorizationUrl:config.auth+"?"+q.toString()});
  }
  if(action==="finish"){
   if(!validState(body.state))return json(o,{error:"Autorização inválida."},400);
   const rows=await rest("psico_oauth_pending",{state_hash:"eq."+await sha(body.state),user_id:"eq."+uid,provider:"eq."+p,return_to:"eq."+o!+originPaths[o!],expires_at:"gt."+new Date().toISOString(),authorization_code:"not.is.null"},"DELETE");
   if(rows.length!==1)return json(o,{error:"Autorização expirada ou conta diferente. Tente novamente."},400);
   const row=rows[0], form=new URLSearchParams({grant_type:"authorization_code",code:row.authorization_code,redirect_uri:callback(p),code_verifier:row.verifier,client_id:config.id});
   const tokenHeaders:Record<string,string>={"Content-Type":"application/x-www-form-urlencoded"};
   if(p==="drive")form.set("client_secret",config.secret);else tokenHeaders.Authorization="Basic "+btoa(config.id+":"+config.secret);
   const t=await fetch(config.token,{method:"POST",headers:tokenHeaders,body:form});
   if(!t.ok)return json(o,{error:"O serviço recusou a autorização. Tente novamente."},400);
   const token=await t.json(),scopes=String(token.scope||"").split(/\s+/);
   if(!token.access_token||(p==="drive"&&!scopes.includes("https://www.googleapis.com/auth/drive.file"))||(p==="spotify"&&!scopes.includes("user-read-private")))return json(o,{error:"Permissão necessária não concedida."},400);
   const profile=await fetch(config.profile,{headers:{Authorization:"Bearer "+token.access_token}});
   if(!profile.ok)return json(o,{error:"Não foi possível verificar a conta externa."},400);
   const info=await profile.json(),subject=p==="drive"?info.sub:info.id;
   if(typeof subject!=="string"||!subject||subject.length>512)throw Error("identity");
   const label=String(p==="drive"?info.name||"Conta Google":info.display_name||"Conta Spotify").slice(0,120);
   // No access/refresh token is saved; future features will request consent again.
   await rest("psico_oauth_connections",{on_conflict:"user_id,provider"},"POST",{user_id:uid,provider:p,provider_subject:subject,display_label:label,connected_at:new Date().toISOString()},"resolution=merge-duplicates,return=representation");
   return json(o,{ok:true});
  }
  return json(o,{error:"Ação inválida."},400);
 }catch{return json(o,{error:"Não foi possível concluir a conexão."},500)}
});