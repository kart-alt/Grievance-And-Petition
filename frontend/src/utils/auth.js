export function parseJwt(token){
  if (!token) return null
  try{
    const p = token.split('.')[1]
    const decoded = atob(p.replace(/-/g,'+').replace(/_/g,'/'))
    return JSON.parse(decodeURIComponent(escape(decoded)))
  }catch(e){
    return null
  }
}

export function getUserFromToken(){
  const t = localStorage.getItem('token')
  const p = parseJwt(t)
  if (!p) return null
  // check expiry (exp is seconds since epoch)
  if (p.exp && Date.now()/1000 > p.exp) {
    // token expired
    logout()
    return null
  }
  return { id: p.sub, role: p.role }
}

export function isTokenExpired(token){
  const p = parseJwt(token)
  if (!p) return true
  if (!p.exp) return false
  return Date.now()/1000 > p.exp
}

export function logout(){
  try{ localStorage.removeItem('token'); localStorage.removeItem('user'); }catch(e){ console.log('clear storage error', e); }
  try{ window.location.href = '/login' }catch(e){ console.log('redirect error', e); }
}
