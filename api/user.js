export async function lookup(username, request=fetch){
 if(typeof username !== 'string' || !/^[a-zA-Z0-9_]{3,20}$/.test(username)) return {status:400,body:{error:'Escribe un nombre de usuario válido (3–20 caracteres).'}};
 try{
  const response=await request('https://users.roblox.com/v1/usernames/users',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({usernames:[username],excludeBannedUsers:true}),signal:AbortSignal.timeout(8000)});
  if(!response.ok) return {status:response.status===429?429:502,body:{error:'Roblox no está disponible temporalmente. Intenta de nuevo.'}};
  const {data}=await response.json(); const u=data?.find(x=>x.name?.toLowerCase()===username.toLowerCase());
  if(!u || !Number.isSafeInteger(u.id)) return {status:404,body:{error:'No encontramos ese usuario público.'}};
  let avatar=null;
  try{const t=await request(`https://thumbnails.roblox.com/v1/users/avatar-headshot?userIds=${u.id}&size=150x150&format=Png&isCircular=false`,{signal:AbortSignal.timeout(3500)}); if(t.ok){const x=(await t.json()).data?.[0]; if(x?.state==='Completed' && typeof x.imageUrl==='string'){const url=new URL(x.imageUrl);if(url.protocol==='https:' && (url.hostname==='rbxcdn.com'||url.hostname.endsWith('.rbxcdn.com'))) avatar=url.href;}}}catch{}
  return {status:200,body:{id:u.id,username:u.name,displayName:u.displayName||u.name,avatar}};
 }catch{return {status:502,body:{error:'No se pudo conectar con Roblox. Intenta de nuevo.'}};}
}
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');
 if(req.method!=='GET'){res.setHeader('Allow','GET');return res.status(405).json({error:'Método no permitido'});}
 const {status,body}=await lookup(req.query?.username);return res.status(status).json(body);
}
